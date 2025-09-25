#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <OneWire.h>
#include <DallasTemperature.h>

#define ONE_WIRE_BUS D0 // DS18B20 data wire connected to D0
OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

const int mq3Pin = A0;
const int mq4Pin = 1024;
const int gasThreshold = 200;

const char* ssid = "OPPO A54";      // Replace with your WiFi SSID
const char* password = "12345678910";  // Replace with your WiFi password
const char* serverUrl = "http://192.168.166.97:3000/data"; // Server endpoint

void setup() {
  Serial.begin(9600);
  sensors.begin();
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connecting to WiFi...");
  }
  Serial.println("Connected to WiFi");
  delay(20000); // Allow MQ sensors to warm up
}

void loop() {
  sensors.requestTemperatures();
  float tempC = sensors.getTempCByIndex(0);
  int mq3Value = analogRead(mq3Pin);
  int mq4Value = analogRead(mq4Pin);

  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    WiFiClient client;  // Create a WiFiClient object
    http.begin(client, serverUrl); // Use the client with begin

    http.addHeader("Content-Type", "application/json");

    String postData = "{\"temperature\":" + String(tempC) +
                      ",\"mq3\":" + String(mq3Value) +
                      ",\"mq4\":" + String(mq4Value) + "}";

    int httpResponseCode = http.POST(postData);
    if (httpResponseCode > 0) {
      Serial.print("Response code: ");
      Serial.println(httpResponseCode);
    } else {
      Serial.print("Error code: ");
      Serial.println(httpResponseCode);
    }
    http.end();
  } else {
    Serial.println("Error connecting to server");
  }
  delay(2000);
}


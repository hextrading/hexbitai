/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { toWebSocketBaseUrl } from '../lib/localize'
import type { ApiEndpointPageId, DocCodeLanguage } from '../types'

type CodeBuilder = (baseUrl: string) => string

const API_CODE_BUILDERS: Record<
  ApiEndpointPageId,
  Record<DocCodeLanguage, CodeBuilder>
> = {
  'api-chat': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/chat/completions" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      { "role": "system", "content": "You are a helpful assistant." },
      { "role": "user", "content": "Hello! Summarize what an API gateway does in one sentence." }
    ],
    "temperature": 0.7
  }'`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello! Summarize what an API gateway does in one sentence.' },
    ],
    temperature: 0.7,
  }),
})

if (!response.ok) {
  throw new Error(\`HTTP \${response.status}: \${await response.text()}\`)
}

const data = await response.json()
console.log(data.choices[0].message.content)`,

    python: (baseUrl) => `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}/v1",
    api_key="sk-your-api-key",
)

completion = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello! Summarize what an API gateway does in one sentence."},
    ],
    temperature=0.7,
)

print(completion.choices[0].message.content)`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	payload := map[string]any{
		"model": "gpt-4o-mini",
		"messages": []map[string]string{
			{"role": "system", "content": "You are a helpful assistant."},
			{"role": "user", "content": "Hello! Summarize what an API gateway does in one sentence."},
		},
		"temperature": 0.7,
	}
	body, _ := json.Marshal(payload)

	req, err := http.NewRequest("POST", "${baseUrl}/v1/chat/completions", bytes.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let api_key = env::var("API_KEY")?;
    let client = Client::new();

    let res = client
        .post("${baseUrl}/v1/chat/completions")
        .bearer_auth(api_key)
        .json(&json!({
            "model": "gpt-4o-mini",
            "messages": [
                { "role": "system", "content": "You are a helpful assistant." },
                { "role": "user", "content": "Hello! Summarize what an API gateway does in one sentence." }
            ],
            "temperature": 0.7
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class ChatCompletionsExample {
    public static void main(String[] args) throws Exception {
        String apiKey = System.getenv("API_KEY");
        String body = """
            {
              "model": "gpt-4o-mini",
              "messages": [
                {"role": "system", "content": "You are a helpful assistant."},
                {"role": "user", "content": "Hello! Summarize what an API gateway does in one sentence."}
              ],
              "temperature": 0.7
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/chat/completions"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + apiKey)
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpClient client = HttpClient.newHttpClient();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

var apiKey = Environment.GetEnvironmentVariable("API_KEY");
using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

var payload = new
{
    model = "gpt-4o-mini",
    messages = new[]
    {
        new { role = "system", content = "You are a helpful assistant." },
        new { role = "user", content = "Hello! Summarize what an API gateway does in one sentence." }
    },
    temperature = 0.7
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/chat/completions", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-responses': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/responses" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "gpt-5.4",
    "instructions": "Respond concisely.",
    "input": "Explain how HTTP streaming works in two sentences."
  }'`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/responses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'gpt-5.4',
    instructions: 'Respond concisely.',
    input: 'Explain how HTTP streaming works in two sentences.',
  }),
})

const data = await response.json()
console.log(data.output[0].content[0].text)`,

    python: (baseUrl) => `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}/v1",
    api_key="sk-your-api-key",
)

response = client.responses.create(
    model="gpt-5.4",
    instructions="Respond concisely.",
    input="Explain how HTTP streaming works in two sentences.",
)

print(response.output_text)`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model":        "gpt-5.4",
		"instructions": "Respond concisely.",
		"input":        "Explain how HTTP streaming works in two sentences.",
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/responses", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1/responses")
        .bearer_auth(env::var("API_KEY")?)
        .json(&json!({
            "model": "gpt-5.4",
            "instructions": "Respond concisely.",
            "input": "Explain how HTTP streaming works in two sentences."
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class ResponsesExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "gpt-5.4",
              "instructions": "Respond concisely.",
              "input": "Explain how HTTP streaming works in two sentences."
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/responses"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    model = "gpt-5.4",
    instructions = "Respond concisely.",
    input = "Explain how HTTP streaming works in two sentences."
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/responses", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-claude': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/messages" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: sk-your-api-key" \\
  -H "anthropic-version: 2023-06-01" \\
  -d '{
    "model": "claude-sonnet-4-6",
    "max_tokens": 1024,
    "messages": [
      { "role": "user", "content": "Write a haiku about clean code." }
    ]
  }'`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.API_KEY ?? '',
    'anthropic-version': '2023-06-01',
  },
  body: JSON.stringify({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    messages: [{ role: 'user', content: 'Write a haiku about clean code.' }],
  }),
})

const data = await response.json()
console.log(data.content[0].text)`,

    python: (baseUrl) => `import anthropic

client = anthropic.Anthropic(
    base_url="${baseUrl}",
    api_key="sk-your-api-key",
)

message = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Write a haiku about clean code."}
    ],
)

print(message.content[0].text)`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model":      "claude-sonnet-4-6",
		"max_tokens": 1024,
		"messages": []map[string]string{
			{"role": "user", "content": "Write a haiku about clean code."},
		},
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/messages", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("x-api-key", os.Getenv("API_KEY"))
	req.Header.Set("anthropic-version", "2023-06-01")

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1/messages")
        .header("x-api-key", env::var("API_KEY")?)
        .header("anthropic-version", "2023-06-01")
        .json(&json!({
            "model": "claude-sonnet-4-6",
            "max_tokens": 1024,
            "messages": [
                { "role": "user", "content": "Write a haiku about clean code." }
            ]
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class ClaudeMessagesExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "claude-sonnet-4-6",
              "max_tokens": 1024,
              "messages": [
                {"role": "user", "content": "Write a haiku about clean code."}
              ]
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/messages"))
            .header("Content-Type", "application/json")
            .header("x-api-key", System.getenv("API_KEY"))
            .header("anthropic-version", "2023-06-01")
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("x-api-key", Environment.GetEnvironmentVariable("API_KEY"));
client.DefaultRequestHeaders.Add("anthropic-version", "2023-06-01");

var payload = new
{
    model = "claude-sonnet-4-6",
    max_tokens = 1024,
    messages = new[]
    {
        new { role = "user", content = "Write a haiku about clean code." }
    }
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/messages", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-gemini': {
    curl: (
      baseUrl
    ) => `curl -X POST "${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent" \\
  -H "Content-Type: application/json" \\
  -H "x-goog-api-key: sk-your-api-key" \\
  -d '{
    "contents": [
      {
        "role": "user",
        "parts": [{ "text": "Give three tips for writing clear API documentation." }]
      }
    ],
    "generationConfig": {
      "temperature": 0.7,
      "maxOutputTokens": 512
    }
  }'`,

    javascript: (baseUrl) => `const response = await fetch(
  '${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.API_KEY ?? '',
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: 'Give three tips for writing clear API documentation.' }],
        },
      ],
      generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
    }),
  }
)

const data = await response.json()
console.log(data.candidates[0].content.parts[0].text)`,

    python: (baseUrl) => `import os
import requests

response = requests.post(
    "${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent",
    headers={
        "Content-Type": "application/json",
        "x-goog-api-key": os.environ["API_KEY"],
    },
    json={
        "contents": [
            {
                "role": "user",
                "parts": [{"text": "Give three tips for writing clear API documentation."}],
            }
        ],
        "generationConfig": {"temperature": 0.7, "maxOutputTokens": 512},
    },
    timeout=60,
)
response.raise_for_status()
data = response.json()
print(data["candidates"][0]["content"]["parts"][0]["text"])`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"contents": []map[string]any{
			{
				"role":  "user",
				"parts": []map[string]string{{"text": "Give three tips for writing clear API documentation."}},
			},
		},
		"generationConfig": map[string]any{"temperature": 0.7, "maxOutputTokens": 512},
	})

	req, _ := http.NewRequest(
		"POST",
		"${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent",
		bytes.NewReader(body),
	)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("x-goog-api-key", os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent")
        .header("x-goog-api-key", env::var("API_KEY")?)
        .json(&json!({
            "contents": [{
                "role": "user",
                "parts": [{ "text": "Give three tips for writing clear API documentation." }]
            }],
            "generationConfig": { "temperature": 0.7, "maxOutputTokens": 512 }
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class GeminiExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "contents": [
                {
                  "role": "user",
                  "parts": [{"text": "Give three tips for writing clear API documentation."}]
                }
              ],
              "generationConfig": {"temperature": 0.7, "maxOutputTokens": 512}
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent"))
            .header("Content-Type", "application/json")
            .header("x-goog-api-key", System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("x-goog-api-key", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    contents = new[]
    {
        new
        {
            role = "user",
            parts = new[] { new { text = "Give three tips for writing clear API documentation." } }
        }
    },
    generationConfig = new { temperature = 0.7, maxOutputTokens = 512 }
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync(
    "${baseUrl}/v1beta/models/gemini-2.5-flash:generateContent",
    content
);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-embeddings': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/embeddings" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "text-embedding-3-small",
    "input": "Unified AI model gateway for developers",
    "encoding_format": "float"
  }'`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/embeddings', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'text-embedding-3-small',
    input: 'Unified AI model gateway for developers',
    encoding_format: 'float',
  }),
})

const data = await response.json()
console.log('Dimensions:', data.data[0].embedding.length)`,

    python: (baseUrl) => `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}/v1",
    api_key="sk-your-api-key",
)

response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Unified AI model gateway for developers",
    encoding_format="float",
)

print("Dimensions:", len(response.data[0].embedding))`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model":           "text-embedding-3-small",
		"input":           "Unified AI model gateway for developers",
		"encoding_format": "float",
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/embeddings", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1/embeddings")
        .bearer_auth(env::var("API_KEY")?)
        .json(&json!({
            "model": "text-embedding-3-small",
            "input": "Unified AI model gateway for developers",
            "encoding_format": "float"
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class EmbeddingsExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "text-embedding-3-small",
              "input": "Unified AI model gateway for developers",
              "encoding_format": "float"
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/embeddings"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    model = "text-embedding-3-small",
    input = "Unified AI model gateway for developers",
    encoding_format = "float"
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/embeddings", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-images': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/images/generations" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "gpt-image-1",
    "prompt": "A minimalist architectural courtyard bathed in warm golden-hour sunlight",
    "n": 1,
    "size": "1024x1024"
  }'`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/images/generations', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'gpt-image-1',
    prompt: 'A minimalist architectural courtyard bathed in warm golden-hour sunlight',
    n: 1,
    size: '1024x1024',
  }),
})

const data = await response.json()
console.log(data.data[0].url ?? data.data[0].b64_json?.slice(0, 64))`,

    python: (baseUrl) => `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}/v1",
    api_key="sk-your-api-key",
)

response = client.images.generate(
    model="gpt-image-1",
    prompt="A minimalist architectural courtyard bathed in warm golden-hour sunlight",
    n=1,
    size="1024x1024",
)

print(response.data[0].url or response.data[0].b64_json[:64])`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model":  "gpt-image-1",
		"prompt": "A minimalist architectural courtyard bathed in warm golden-hour sunlight",
		"n":      1,
		"size":   "1024x1024",
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/images/generations", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1/images/generations")
        .bearer_auth(env::var("API_KEY")?)
        .json(&json!({
            "model": "gpt-image-1",
            "prompt": "A minimalist architectural courtyard bathed in warm golden-hour sunlight",
            "n": 1,
            "size": "1024x1024"
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class ImageGenerationExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "gpt-image-1",
              "prompt": "A minimalist architectural courtyard bathed in warm golden-hour sunlight",
              "n": 1,
              "size": "1024x1024"
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/images/generations"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    model = "gpt-image-1",
    prompt = "A minimalist architectural courtyard bathed in warm golden-hour sunlight",
    n = 1,
    size = "1024x1024"
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/images/generations", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-audio': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/audio/speech" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "tts-1",
    "input": "Welcome to the unified AI API gateway.",
    "voice": "alloy",
    "response_format": "mp3"
  }' \\
  --output speech.mp3`,

    javascript: (baseUrl) => `import { writeFile } from 'node:fs/promises'

const response = await fetch('${baseUrl}/v1/audio/speech', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'tts-1',
    input: 'Welcome to the unified AI API gateway.',
    voice: 'alloy',
    response_format: 'mp3',
  }),
})

const audioBuffer = Buffer.from(await response.arrayBuffer())
await writeFile('speech.mp3', audioBuffer)
console.log('Saved speech.mp3')`,

    python: (baseUrl) => `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}/v1",
    api_key="sk-your-api-key",
)

with client.audio.speech.with_streaming_response.create(
    model="tts-1",
    voice="alloy",
    input="Welcome to the unified AI API gateway.",
) as response:
    response.stream_to_file("speech.mp3")`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model":           "tts-1",
		"input":           "Welcome to the unified AI API gateway.",
		"voice":           "alloy",
		"response_format": "mp3",
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/audio/speech", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	out, _ := os.Create("speech.mp3")
	defer out.Close()
	_, _ = io.Copy(out, resp.Body)
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;
use tokio::fs;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let bytes = client
        .post("${baseUrl}/v1/audio/speech")
        .bearer_auth(env::var("API_KEY")?)
        .json(&json!({
            "model": "tts-1",
            "input": "Welcome to the unified AI API gateway.",
            "voice": "alloy",
            "response_format": "mp3"
        }))
        .send()
        .await?
        .bytes()
        .await?;

    fs::write("speech.mp3", bytes).await?;
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

public class AudioSpeechExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "tts-1",
              "input": "Welcome to the unified AI API gateway.",
              "voice": "alloy",
              "response_format": "mp3"
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/audio/speech"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofFile(Path.of("speech.mp3")));
        System.out.println("Saved speech.mp3");
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    model = "tts-1",
    input = "Welcome to the unified AI API gateway.",
    voice = "alloy",
    response_format = "mp3"
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/audio/speech", content);
var bytes = await response.Content.ReadAsByteArrayAsync();
await File.WriteAllBytesAsync("speech.mp3", bytes);`,
  },

  'api-rerank': {
    curl: (baseUrl) => `curl -X POST "${baseUrl}/v1/rerank" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "jina-reranker-v2-base-multilingual",
    "query": "How do I configure Claude Code?",
    "documents": [
      "Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.",
      "Embeddings convert text strings into dense float vectors.",
      "Use GET /v1/models to inspect available model IDs."
    ],
    "top_n": 2,
    "return_documents": true
  }'`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/rerank', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'jina-reranker-v2-base-multilingual',
    query: 'How do I configure Claude Code?',
    documents: [
      'Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.',
      'Embeddings convert text strings into dense float vectors.',
      'Use GET /v1/models to inspect available model IDs.',
    ],
    top_n: 2,
    return_documents: true,
  }),
})

const data = await response.json()
console.log(data.results)`,

    python: (baseUrl) => `import os
import requests

response = requests.post(
    "${baseUrl}/v1/rerank",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {os.environ['API_KEY']}",
    },
    json={
        "model": "jina-reranker-v2-base-multilingual",
        "query": "How do I configure Claude Code?",
        "documents": [
            "Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.",
            "Embeddings convert text strings into dense float vectors.",
            "Use GET /v1/models to inspect available model IDs.",
        ],
        "top_n": 2,
        "return_documents": True,
    },
    timeout=60,
)
response.raise_for_status()
print(response.json()["results"])`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model": "jina-reranker-v2-base-multilingual",
		"query": "How do I configure Claude Code?",
		"documents": []string{
			"Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.",
			"Embeddings convert text strings into dense float vectors.",
			"Use GET /v1/models to inspect available model IDs.",
		},
		"top_n":            2,
		"return_documents": true,
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/rerank", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1/rerank")
        .bearer_auth(env::var("API_KEY")?)
        .json(&json!({
            "model": "jina-reranker-v2-base-multilingual",
            "query": "How do I configure Claude Code?",
            "documents": [
                "Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.",
                "Embeddings convert text strings into dense float vectors.",
                "Use GET /v1/models to inspect available model IDs."
            ],
            "top_n": 2,
            "return_documents": true
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class RerankExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "jina-reranker-v2-base-multilingual",
              "query": "How do I configure Claude Code?",
              "documents": [
                "Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.",
                "Embeddings convert text strings into dense float vectors.",
                "Use GET /v1/models to inspect available model IDs."
              ],
              "top_n": 2,
              "return_documents": true
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/rerank"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    model = "jina-reranker-v2-base-multilingual",
    query = "How do I configure Claude Code?",
    documents = new[]
    {
        "Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json.",
        "Embeddings convert text strings into dense float vectors.",
        "Use GET /v1/models to inspect available model IDs."
    },
    top_n = 2,
    return_documents = true
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/rerank", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-video': {
    curl: (baseUrl) => `# 1. Submit video generation task
curl -X POST "${baseUrl}/v1/video/generations" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "sora-2",
    "prompt": "Smooth drone shot gliding over snow-covered alpine peaks at sunrise",
    "duration": 5,
    "aspect_ratio": "16:9"
  }'

# 2. Poll task status with the returned task_id
curl "${baseUrl}/v1/video/generations/<task_id>" \\
  -H "Authorization: Bearer sk-your-api-key"`,

    javascript: (
      baseUrl
    ) => `const submitRes = await fetch('${baseUrl}/v1/video/generations', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
  body: JSON.stringify({
    model: 'sora-2',
    prompt: 'Smooth drone shot gliding over snow-covered alpine peaks at sunrise',
    duration: 5,
    aspect_ratio: '16:9',
  }),
})

const task = await submitRes.json()
console.log('Task ID:', task.task_id)

const pollRes = await fetch(\`${baseUrl}/v1/video/generations/\${task.task_id}\`, {
  headers: { Authorization: \`Bearer \${process.env.API_KEY}\` },
})
console.log(await pollRes.json())`,

    python: (baseUrl) => `import os
import requests

headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.environ['API_KEY']}",
}

submit = requests.post(
    "${baseUrl}/v1/video/generations",
    headers=headers,
    json={
        "model": "sora-2",
        "prompt": "Smooth drone shot gliding over snow-covered alpine peaks at sunrise",
        "duration": 5,
        "aspect_ratio": "16:9",
    },
    timeout=60,
)
submit.raise_for_status()
task_id = submit.json()["task_id"]

status = requests.get(
    f"${baseUrl}/v1/video/generations/{task_id}",
    headers={"Authorization": headers["Authorization"]},
    timeout=60,
)
print(status.json())`,

    go: (baseUrl) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model":        "sora-2",
		"prompt":       "Smooth drone shot gliding over snow-covered alpine peaks at sunrise",
		"duration":     5,
		"aspect_ratio": "16:9",
	})

	req, _ := http.NewRequest("POST", "${baseUrl}/v1/video/generations", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use serde_json::json;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .post("${baseUrl}/v1/video/generations")
        .bearer_auth(env::var("API_KEY")?)
        .json(&json!({
            "model": "sora-2",
            "prompt": "Smooth drone shot gliding over snow-covered alpine peaks at sunrise",
            "duration": 5,
            "aspect_ratio": "16:9"
        }))
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class VideoGenerationExample {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "sora-2",
              "prompt": "Smooth drone shot gliding over snow-covered alpine peaks at sunrise",
              "duration": 5,
              "aspect_ratio": "16:9"
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/video/generations"))
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var payload = new
{
    model = "sora-2",
    prompt = "Smooth drone shot gliding over snow-covered alpine peaks at sunrise",
    duration = 5,
    aspect_ratio = "16:9"
};

var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
var response = await client.PostAsync("${baseUrl}/v1/video/generations", content);
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-models': {
    curl: (baseUrl) => `curl "${baseUrl}/v1/models" \\
  -H "Authorization: Bearer sk-your-api-key"`,

    javascript: (
      baseUrl
    ) => `const response = await fetch('${baseUrl}/v1/models', {
  headers: {
    Authorization: \`Bearer \${process.env.API_KEY}\`,
  },
})

const data = await response.json()
console.log(data.data.map((item) => item.id))`,

    python: (baseUrl) => `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}/v1",
    api_key="sk-your-api-key",
)

models = client.models.list()
for model in models.data:
    print(model.id)`,

    go: (baseUrl) => `package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	req, _ := http.NewRequest("GET", "${baseUrl}/v1/models", nil)
	req.Header.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	resBody, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBody))
}`,

    rust: (baseUrl) => `use reqwest::Client;
use std::env;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new();
    let res = client
        .get("${baseUrl}/v1/models")
        .bearer_auth(env::var("API_KEY")?)
        .send()
        .await?
        .text()
        .await?;

    println!("{res}");
    Ok(())
}`,

    java: (baseUrl) => `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class ListModelsExample {
    public static void main(String[] args) throws Exception {
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("${baseUrl}/v1/models"))
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .GET()
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,

    csharp: (baseUrl) => `using System.Net.Http.Headers;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("API_KEY"));

var response = await client.GetAsync("${baseUrl}/v1/models");
Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },

  'api-realtime': {
    curl: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `# Connect via websocat (WebSocket CLI)
websocat "${wsBase}/v1/realtime?model=gpt-realtime" \\
  -H="Authorization: Bearer sk-your-api-key" \\
  -H="OpenAI-Beta: realtime=v1"`
    },

    javascript: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `import WebSocket from 'ws'

const ws = new WebSocket('${wsBase}/v1/realtime?model=gpt-realtime', {
  headers: {
    Authorization: \`Bearer \${process.env.API_KEY}\`,
    'OpenAI-Beta': 'realtime=v1',
  },
})

ws.on('open', () => {
  ws.send(
    JSON.stringify({
      type: 'response.create',
      response: { modalities: ['text'], instructions: 'Say hello in one sentence.' },
    })
  )
})

ws.on('message', (data) => {
  console.log(data.toString())
})`
    },

    python: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `import asyncio
import json
import os
import websockets

async def main():
    url = "${wsBase}/v1/realtime?model=gpt-realtime"
    headers = {
        "Authorization": f"Bearer {os.environ['API_KEY']}",
        "OpenAI-Beta": "realtime=v1",
    }
    async with websockets.connect(url, additional_headers=headers) as ws:
        await ws.send(json.dumps({
            "type": "response.create",
            "response": {
                "modalities": ["text"],
                "instructions": "Say hello in one sentence.",
            },
        }))
        print(await ws.recv())

asyncio.run(main())`
    },

    go: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `package main

import (
	"fmt"
	"net/http"
	"os"

	"github.com/gorilla/websocket"
)

func main() {
	headers := http.Header{}
	headers.Set("Authorization", "Bearer "+os.Getenv("API_KEY"))
	headers.Set("OpenAI-Beta", "realtime=v1")

	conn, _, err := websocket.DefaultDialer.Dial("${wsBase}/v1/realtime?model=gpt-realtime", headers)
	if err != nil {
		panic(err)
	}
	defer conn.Close()

	_, msg, err := conn.ReadMessage()
	if err != nil {
		panic(err)
	}
	fmt.Println(string(msg))
}`
    },

    rust: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `use futures_util::StreamExt;
use std::env;
use tokio_tungstenite::connect_async;
use tokio_tungstenite::tungstenite::client::IntoClientRequest;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut req = "${wsBase}/v1/realtime?model=gpt-realtime".into_client_request()?;
    req.headers_mut().insert(
        "Authorization",
        format!("Bearer {}", env::var("API_KEY")?).parse()?,
    );
    req.headers_mut().insert("OpenAI-Beta", "realtime=v1".parse()?);

    let (mut ws_stream, _) = connect_async(req).await?;
    if let Some(Ok(msg)) = ws_stream.next().await {
        println!("{msg}");
    }
    Ok(())
}`
    },

    java: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.WebSocket;
import java.util.concurrent.CompletionStage;

public class RealtimeExample {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        WebSocket ws = client.newWebSocketBuilder()
            .header("Authorization", "Bearer " + System.getenv("API_KEY"))
            .header("OpenAI-Beta", "realtime=v1")
            .buildAsync(
                URI.create("${wsBase}/v1/realtime?model=gpt-realtime"),
                new WebSocket.Listener() {
                    @Override
                    public CompletionStage<?> onText(WebSocket webSocket, CharSequence data, boolean last) {
                        System.out.println(data);
                        return WebSocket.Listener.super.onText(webSocket, data, last);
                    }
                }
            )
            .join();

        Thread.sleep(3000);
        ws.sendClose(WebSocket.NORMAL_CLOSURE, "done").join();
    }
}`
    },

    csharp: (baseUrl) => {
      const wsBase = toWebSocketBaseUrl(baseUrl)
      return `using System.Net.WebSockets;
using System.Text;

using var ws = new ClientWebSocket();
ws.Options.SetRequestHeader("Authorization", $"Bearer {Environment.GetEnvironmentVariable("API_KEY")}");
ws.Options.SetRequestHeader("OpenAI-Beta", "realtime=v1");

await ws.ConnectAsync(new Uri("${wsBase}/v1/realtime?model=gpt-realtime"), CancellationToken.None);

var buffer = new byte[4096];
var result = await ws.ReceiveAsync(buffer, CancellationToken.None);
Console.WriteLine(Encoding.UTF8.GetString(buffer, 0, result.Count));`
    },
  },
}

export function getApiCodeSample(
  endpointId: ApiEndpointPageId,
  language: DocCodeLanguage,
  baseUrl: string
): string {
  return API_CODE_BUILDERS[endpointId][language](baseUrl)
}

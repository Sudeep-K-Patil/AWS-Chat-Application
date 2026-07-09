# 💬 Chat Bot Using Cloud (AWS Amplify + React)

A **cloud-based real-time chat application** built using **AWS Amplify**, **AppSync (GraphQL API)**, and **Amazon Cognito** for authentication.  
This project demonstrates how cloud services can power a secure, scalable chat platform with serverless backend infrastructure.

---

## 🚀 Features

- 🔐 **User Authentication** using Amazon Cognito  
- 💬 **Real-Time Messaging** powered by AWS AppSync GraphQL Subscriptions  
- ☁️ **Serverless Backend** — no traditional servers needed  
- ⚡ **Scalable & Reliable** cloud-based architecture using AWS Amplify  
- 🎨 **Responsive Frontend** built with React  
- 🔒 **Secure Configuration** — all sensitive AWS details stored in `.env` (excluded from repo)

---

## 🧠 Tech Stack

| Layer | Technology Used |
|-------|------------------|
| Frontend | React (JavaScript) |
| Cloud Framework | AWS Amplify |
| API | AWS AppSync (GraphQL) |
| Authentication | Amazon Cognito |
| Hosting | AWS Amplify Hosting / Vercel (optional) |
| Database | DynamoDB (via AppSync resolvers) |

---

## 🏗️ Architecture Overview

```text
┌───────────────────────────────┐
│          React Frontend       │
│   (User Interface, Chat UI)   │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│       AWS Amplify Framework   │
│   (Manages Cloud Resources)   │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│    AWS AppSync (GraphQL API)  │
│   Handles Queries/Mutations   │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│     Amazon Cognito Auth       │
│   User Sign-in/Sign-up Flow   │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│   DynamoDB (AWS NoSQL DB)     │
│  Stores chat messages, users  │
└───────────────────────────────┘


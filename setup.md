# Quick Setup Guide

## Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

## Quick Start

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Setup Environment**
   ```bash
   cp env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Seed Database**
   ```bash
   node seed.js
   ```

4. **Start Backend**
   ```bash
   npm run dev
   ```

5. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

6. **Start Frontend**
   ```bash
   npm run dev
   ```

## Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Test User Flow
1. Register a new account
2. Browse books on homepage
3. Click on a book to view details
4. Add a review with rating and comment
5. View your reviews in "My Reviews"
6. Edit or delete your reviews

Enjoy your Book Review Platform! 📚


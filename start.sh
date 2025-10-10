#!/bin/bash
cd backend
npm install
cd ../client
npm install
npm run build
cd ../backend
npm start

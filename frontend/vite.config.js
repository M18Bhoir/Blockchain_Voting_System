import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Debugging: Log environment variables
console.log("VITE_CONTRACT_ADDRESS from .env:", process.env.VITE_CONTRACT_ADDRESS);

export default defineConfig({
  plugins: [react()],
});

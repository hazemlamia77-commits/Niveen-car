import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({base: process.env.VITE_STATIC_PREVIEW === 'true' ? '/Niveen-car/' : '/',plugins:[react()],server:{host:'0.0.0.0',allowedHosts:true,proxy:{'/api':'http://127.0.0.1:3001'}}});

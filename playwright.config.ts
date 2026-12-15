import {existsSync} from 'node:fs'
import {defineConfig} from '@playwright/test'

const systemChrome='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const hasSystemChrome=process.platform==='win32'&&existsSync(systemChrome)

export default defineConfig({
 testDir:'./tests',
 testMatch:'**/*.spec.ts',
 timeout:30_000,
 retries:0,
 use:{
  baseURL:'http://127.0.0.1:3100',
  ...(hasSystemChrome?{channel:'chrome'}:{}),
  trace:'retain-on-failure'
 },
 webServer:{
  command:'npm run start -- -p 3100 -H 127.0.0.1',
  url:'http://127.0.0.1:3100',
  reuseExistingServer:false,
  timeout:60_000
 }
})

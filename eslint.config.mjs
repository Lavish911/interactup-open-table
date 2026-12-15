import web from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'
const config=[...web,...ts,{ignores:['.next/**','test-results/**','playwright-report/**','next-env.d.ts','.vercel/**']}]
export default config

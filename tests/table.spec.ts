import {test,expect} from '@playwright/test'
for(const width of [320,390,768,1024,1440]){
 test('interactive compass at '+width,async({browser})=>{
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<800,reducedMotion:'reduce'})
  await page.goto('/')
  await page.getByRole('link',{name:'Take a seat'}).click()
  await expect(page).toHaveURL(/#open-table$/)
  const dial=page.locator('.table-3d-plinth')
  await dial.scrollIntoViewIfNeeded()
  const b=(await dial.boundingBox())!
  for(const [x,y,goal] of [[.8,.5,'build'],[.5,.8,'lead'],[.2,.5,'meet'],[.5,.2,'speak'],[.5,.5,'build']] as const){
   const device=width<800?page.touchscreen.tap.bind(page.touchscreen):page.mouse.click.bind(page.mouse)
   await device(b.x+x*b.width,b.y+y*b.height)
   await expect(page.locator('.living-table-wrap')).toHaveAttribute('data-active-seat',goal)
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  }
  if(process.env.TABLE_SHOTS){
    await page.locator('#open-table').screenshot({path:process.env.TABLE_SHOTS+'/table-'+width+'.png'})
    await page.locator('.hero').screenshot({path:process.env.TABLE_SHOTS+'/hero-'+width+'.png'})
  }
  await page.close()
 })
}

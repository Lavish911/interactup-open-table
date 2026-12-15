import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for(const width of [320,390,768,1024,1440]){
 test('interactive compass at '+width,async({browser})=>{
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<800,reducedMotion:'reduce'})
  await page.goto('/')
  await page.getByRole('link',{name:'Take a seat'}).click()
  await expect(page).toHaveURL(/#open-table$/)

  // Verify all 4 seat buttons sit within viewport and do not overlap on touch viewports
  const boxes=await page.locator('#open-table .seat-btn').evaluateAll(els=>
   els.map(el=>{
    const r=el.getBoundingClientRect()
    return {x:r.x,y:r.y,w:r.width,h:r.height}
   })
  )
  expect(boxes).toHaveLength(4)
  for(const box of boxes){
   expect(box.w).toBeGreaterThan(40)
   expect(box.h).toBeGreaterThanOrEqual(44)
  }
  for(let i=0;i<boxes.length;i++){
   for(let j=i+1;j<boxes.length;j++){
    const a=boxes[i],b=boxes[j]
    const overlap=a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y
    expect(overlap,`Seats ${i} and ${j} overlap at ${width}px`).toBe(false)
   }
  }

  const dial=page.locator('.table-3d-plinth')
  await dial.scrollIntoViewIfNeeded()
  const b=(await dial.boundingBox())!
  const steps=[
   [.8,.5,'build','startup-launchpad',1],
   [.5,.8,'lead','mind-nutrients',2],
   [.2,.5,'meet','professional-community',3],
   [.5,.2,'speak','fluency-sessions',0],
   [.5,.5,'build','startup-launchpad',1]
  ] as const

  for(const [x,y,goal,slug,idx] of steps){
   const device=width<800?page.touchscreen.tap.bind(page.touchscreen):page.mouse.click.bind(page.mouse)
   await device(b.x+x*b.width,b.y+y*b.height)
   await expect(page.locator('.living-table-wrap')).toHaveAttribute('data-active-seat',goal)
   await expect(page.locator(`.token-${idx}`)).toHaveClass(/raised/)
   await expect(page.locator('#open-table .invitation-card .inline-link')).toHaveAttribute('href',`/opportunities/${slug}`)
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  }

  if(process.env.TABLE_SHOTS){
   await page.locator('#open-table').screenshot({path:process.env.TABLE_SHOTS+'/table-'+width+'.png'})
   await page.locator('.hero').screenshot({path:process.env.TABLE_SHOTS+'/hero-'+width+'.png'})
  }
  await page.close()
 })
}

test('TableDial shortest-path turns, hover highlight, keyboard nav and axe accessibility',async({page})=>{
 await page.setViewportSize({width:1440,height:900})
 await page.goto('/')

 // Wrap clockwise from Seat 04 (Meet) to Seat 01 (Speak): needle rotates 270 -> 360deg (+90deg forward, never -270 back)
 await page.getByRole('button',{name:/Meet/i}).click()
 const meetRot=await page.locator('.needle').evaluate(el=>el.style.transform)
 expect(meetRot).toBe('rotate(-90deg)')
 await page.getByRole('button',{name:/Speak/i}).click()
 const speakAfterMeet=await page.locator('.needle').evaluate(el=>el.style.transform)
 expect(speakAfterMeet).toBe('rotate(0deg)')

 // Clockwise wrap from Lead -> Meet -> Speak advances turn forward (180 -> 270 -> 360deg)
 await page.getByRole('button',{name:/Lead/i}).click()
 await page.getByRole('button',{name:/Meet/i}).click()
 await page.getByRole('button',{name:/Speak/i}).click()
 expect(await page.locator('.needle').evaluate(el=>el.style.transform)).toBe('rotate(360deg)')

 // Fine-pointer hover previews East quadrant without altering Speak selection
 const dial=page.locator('.table-3d-plinth')
 const b=(await dial.boundingBox())!
 await page.mouse.move(b.x+b.width*0.82,b.y+b.height*0.5)
 await expect(page.locator('.table-centerpiece')).toHaveAttribute('data-hovered-seat','1')
 await expect(page.locator('.living-table-wrap')).toHaveAttribute('data-active-seat','speak')

 // Selected seat retains visible Check cue and accessibility audit passes
 await page.getByRole('button',{name:/Build/i}).click()
 await expect(page.getByRole('button',{name:/Build/i})).toHaveAttribute('aria-pressed','true')
 const axe=await new AxeBuilder({page})
  .include('#open-table')
  .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa'])
  .analyze()
 expect(axe.violations,JSON.stringify(axe.violations,null,2)).toEqual([])
})

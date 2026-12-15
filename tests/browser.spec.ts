import AxeBuilder from '@axe-core/playwright'
import {expect,test} from '@playwright/test'

const routes=[
 '/',
 '/opportunities',
 '/opportunities/fluency-sessions',
 '/opportunities/startup-launchpad',
 '/opportunities/mind-nutrients',
 '/opportunities/professional-community',
 '/opportunities/valuation-vanguard',
 '/opportunities/great-debate',
 '/opportunities/committee-selection',
 '/switch-sides',
 '/colleges',
 '/brands'
]

const widths=[320,360,390,768,1024,1440]

test.describe('routes, accessibility and 404 handling',()=>{
 for(const path of routes){
  test(`renders ${path} cleanly with accessible headings and zero console errors`,async ({page})=>{
   const errors:string[]=[]
   page.on('pageerror',err=>errors.push(err.message))
   page.on('console',msg=>{
    if(msg.type()==='error')errors.push(msg.text())
   })

   const res=await page.goto(path,{waitUntil:'networkidle'})
   expect(res?.status()).toBe(200)
   await expect(page.locator('h1')).toHaveCount(1)
   await expect(page.locator('main')).toBeVisible()
   const title=await page.title()
   expect(title).toContain('InteractUp concept')

   const axe=await new AxeBuilder({page})
    .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa'])
    .analyze()
   expect(axe.violations,JSON.stringify(axe.violations,null,2)).toEqual([])
   expect(errors).toEqual([])
  })
 }

 test('returns real 404 for unknown slug and unknown page with working recovery',async ({page})=>{
  const missingSlug=await page.goto('/opportunities/does-not-exist')
  expect(missingSlug?.status()).toBe(404)
  await expect(page.getByRole('heading',{level:1})).toBeVisible()
  await expect(page.getByRole('link',{name:/Browse opportunities/i})).toBeVisible()

  const missingPath=await page.goto('/completely-missing')
  expect(missingPath?.status()).toBe(404)
 })
})

test.describe('homepage, navigation and responsive overflow',()=>{
 test('switches all four Living Open Table seats via mouse, keyboard, touch and supports static fallback',async ({page,browser})=>{
  await page.setViewportSize({width:1440,height:900})
  await page.goto('/')

  // All 4 seats update spatial indicator, aria-pressed and destination link
  const expected=[
   ['Speak','fluency-sessions'],
   ['Build','startup-launchpad'],
   ['Lead','mind-nutrients'],
   ['Meet','professional-community']
  ] as const

  for(const [goal,slug] of expected){
   const btn=page.getByRole('button',{name:new RegExp(goal,'i')})
   await btn.click()
   await expect(btn).toHaveAttribute('aria-pressed','true')
   await expect(page.locator('.living-table-wrap')).toHaveAttribute('data-active-seat',goal.toLowerCase())
   await expect(page.locator('.task .inline-link')).toHaveAttribute('href',`/opportunities/${slug}`)
  }

  // Arrow-key navigation moves around the table cleanly
  const speakBtn=page.getByRole('button',{name:/Speak/i})
  await speakBtn.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('button',{name:/Build/i})).toHaveAttribute('aria-pressed','true')
  await expect(page.getByRole('button',{name:/Build/i})).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(speakBtn).toHaveAttribute('aria-pressed','true')

  // Touch-compatible mobile seat interaction
  const touchCtx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true})
  const touchPage=await touchCtx.newPage()
  await touchPage.goto('/')
  await touchPage.getByRole('button',{name:/Lead/i}).tap()
  await expect(touchPage.locator('.task')).toContainText('Mind Nutrients')
  await expect(touchPage.locator('.task .inline-link')).toHaveAttribute('href','/opportunities/mind-nutrients')
  await touchCtx.close()

  // Static no-JS fallback preserves direct opportunity links
  const staticCtx=await browser.newContext({javaScriptEnabled:false})
  const staticPage=await staticCtx.newPage()
  await staticPage.goto('/')
  await expect(staticPage.locator('h1')).toContainText('Good ideas')
  await expect(staticPage.locator('.noscript-paths a')).toHaveCount(4)
  await expect(staticPage.locator('.noscript-paths a[href="/opportunities/startup-launchpad"]')).toBeVisible()
  await staticCtx.close()
 })

 test('activates desktop hero perspective on fine pointers and triggers scroll story reveals',async ({page})=>{
  await page.setViewportSize({width:1440,height:900})
  await page.goto('/')
  const stage=page.locator('.hero-stage')
  await expect(stage).toHaveAttribute('data-pointer','enabled')
  const box=await stage.boundingBox()
  expect(box).not.toBeNull()
  await page.mouse.move(box!.x+box!.width*0.85,box!.y+box!.height*0.25)
  const px=await stage.evaluate(el=>getComputedStyle(el).getPropertyValue('--px').trim())
  expect(Number(px)).toBeGreaterThan(0.2)

  await page.locator('[data-story="switch"]').scrollIntoViewIfNeeded()
  await expect(page.locator('[data-story="switch"]')).toHaveAttribute('data-in','true')
  await page.locator('#work-together').scrollIntoViewIfNeeded()
  await expect(page.locator('#work-together')).toHaveAttribute('data-in','true')
  const progressTransform=await page.locator('.story-progress-bar span').evaluate(el=>el.style.transform)
  expect(progressTransform).not.toBe('scaleX(0)')
 })

 test('switches homepage goal preview and manages mobile menu keyboard focus',async ({page})=>{
  await page.setViewportSize({width:1440,height:900})
  await page.goto('/')
  await page.getByRole('button',{name:/Build/i}).click()
  await expect(page.locator('.task')).toContainText('Startup Launchpad')
  await page.getByRole('button',{name:/Meet/i}).click()
  await expect(page.locator('.task')).toContainText('Professional Community')

  await page.setViewportSize({width:390,height:844})
  const menuBtn=page.getByRole('button',{name:/Menu/i})
  await expect(menuBtn).toBeVisible()
  await menuBtn.click()
  await expect(menuBtn).toHaveAttribute('aria-expanded','true')
  await expect(page.locator('#links')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menuBtn).toHaveAttribute('aria-expanded','false')
  await expect(menuBtn).toBeFocused()
 })

 for(const width of widths){
  test(`no horizontal overflow at ${width}px across primary templates`,async ({page})=>{
   await page.setViewportSize({width,height:800})
   for(const path of ['/','/opportunities','/opportunities/great-debate','/switch-sides','/colleges','/brands']){
    await page.goto(path)
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)
    expect(overflow,`${path} at ${width}px overflowed by ${overflow}px`).toBeLessThanOrEqual(1)
   }
  })
 }
})

test.describe('opportunity discovery and detail safeguards',()=>{
 test('supports GET search, filters, empty states, reset and browser Back',async ({page})=>{
  await page.goto('/opportunities')
  await page.getByLabel('Search opportunities').fill('PEER   teaching')
  await page.getByRole('button',{name:/Apply filters/i}).click()
  await expect(page).toHaveURL(/q=PEER/)
  await expect(page.locator('.count')).toHaveText('1 of 7 opportunities')
  await expect(page.locator('.rows')).toContainText('Mind Nutrients')

  await page.getByLabel('Goal',{exact:true}).selectOption('meet')
  await page.getByLabel('Search opportunities').fill('')
  await page.getByRole('button',{name:/Apply filters/i}).click()
  await expect(page).toHaveURL(/goal=meet/)
  await expect(page.locator('.rows')).toContainText('Professional Community')
  await expect(page.getByLabel('Goal',{exact:true})).toHaveValue('meet')

  await page.goBack()
  await expect(page).toHaveURL(/q=PEER/)
  await expect(page.locator('.rows')).toContainText('Mind Nutrients')

  await page.goto('/opportunities?q=zebra')
  await expect(page.locator('.count')).toHaveText('0 of 7 opportunities')
  await expect(page.locator('.empty')).toContainText('No matches for these filters.')
  await page.locator('.empty').getByRole('link',{name:/Clear all/i}).click()
  await expect(page).toHaveURL(/\/opportunities$/)
  await expect(page.locator('.count')).toHaveText('7 of 7 opportunities')

  await page.goto('/opportunities?status=open')
  await expect(page.locator('.empty')).toContainText('No openings are confirmed right now.')
  await page.getByRole('link',{name:/Explore programmes/i}).click()
  await expect(page).toHaveURL(/status=programme/)
  await expect(page.locator('.count')).toHaveText('4 of 7 opportunities')

  await page.locator('.goal-tabs').getByRole('link',{name:'Build'}).click()
  await expect(page).toHaveURL(/goal=build/)
  await expect(page.locator('.count')).toHaveText('2 of 7 opportunities')
 })

 test('maintains distinct forms and safe past states on details',async ({page})=>{
  await page.goto('/opportunities/great-debate')
  await expect(page.locator('.panel')).toContainText('Scheduled date passed')
  await expect(page.locator('.panel')).toContainText('Try Switch Sides')
  await expect(page.locator('.panel a[href*="wa.me"]')).toHaveCount(0)
  await expect(page.locator('.panel a[href*="forms.gle"]')).toHaveCount(0)

  await page.goto('/opportunities/professional-community')
  await expect(page.getByRole('link',{name:/View general professional form/i})).toHaveAttribute(
   'href',
   'https://forms.gle/LbWEk6DzjZNLBHP2A'
  )
  await expect(page.getByRole('link',{name:/MBA \/ PGDM graduates only/i})).toHaveAttribute(
   'href',
   'https://forms.gle/VrsZXdP883nYTSEh6'
  )

  await page.goto('/opportunities/startup-launchpad')
  await expect(page.locator('a[href*="HYiU5XBBmQqhFTzx6"]')).toHaveCount(0)
 })
})

test.describe('Switch Sides interactive journey',()=>{
 test('completes all Topic A paths, validation, skip, back, restart and Topic B',async ({page})=>{
  await page.goto('/switch-sides')

  // Validation on missing position
  await page.getByRole('button',{name:/Start practice/i}).click()
  await expect(page.locator('.step-counter')).toHaveText('Step 2 of 4')
  await page.getByRole('button',{name:/Consider my choice/i}).click()
  await expect(page.locator('main [role="alert"]')).toHaveText('Choose one of the two proposals to continue')
  await expect(page.locator('input[name="proposal"]').first()).toBeFocused()

  // Run Topic A path 1: Reserve one meeting -> Separated
  await page.getByRole('radio',{name:/Reserve one meeting/i}).check()
  await page.getByRole('button',{name:/Consider my choice/i}).click()
  await expect(page.locator('.exercise-compact-bar')).toContainText('Private practice. Nothing saved or scored.')
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('.waiting-seat')).toContainText('Keep every meeting mixed')
  await expect(page.locator('.first-choice-box')).toContainText('What would help a first-time visitor take part?')
  await expect(page.locator('.seat-track')).not.toHaveClass(/is-switched/)
  await page.getByRole('button',{name:/Switch sides/i}).click()

  await expect(page.locator('.step-counter')).toHaveText('Step 3 of 4')
  await expect(page.locator('.seat-track')).toHaveClass(/is-switched/)
  await expect(page.locator('.table-mat')).toHaveClass(/is-switched-mat/)
  await expect(page.locator('.side-opposing')).toContainText('Keep every meeting mixed')

  // Validation on missing concern
  await page.getByRole('button',{name:/See a possible revision/i}).click()
  await expect(page.locator('main [role="alert"]')).toHaveText('Choose a concern or skip reflection')
  await expect(page.locator('input[name="concern"]').first()).toBeFocused()

  const step3Axe=await new AxeBuilder({page})
   .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa'])
   .analyze()
  expect(step3Axe.violations,JSON.stringify(step3Axe.violations,null,2)).toEqual([])

  await page.getByRole('radio',{name:/Beginners might feel separated/i}).check()
  await page.getByRole('button',{name:/See a possible revision/i}).click()
  await expect(page.locator('.step-counter')).toHaveText('Step 4 of 4')
  await expect(page.locator('.revision-slip')).toContainText('paired activity led by a returning member')
  await expect(page.locator('.next-paths')).toContainText('Explore Fluency Sessions')
  await expect(page.locator('.next-paths')).toContainText('Discuss this on campus')

  // Back and Skip reflection
  await page.getByRole('button',{name:/Back/i}).click()
  await expect(page.locator('.step-counter')).toHaveText('Step 3 of 4')
  await page.getByRole('button',{name:/Skip reflection/i}).click()
  await expect(page.locator('.revision-slip')).toContainText('Which risk would you check before deciding?')

  // Restart & Topic B keyboard selection
  await page.getByRole('button',{name:/Try again/i}).click()
  await expect(page.locator('.step-counter')).toHaveText('Step 1 of 4')
  await page.getByRole('radio',{name:/The first product test/i}).check()
  await page.getByRole('button',{name:/Start practice/i}).click()
  await page.getByRole('radio',{name:/Interview people first/i}).check()
  await page.getByRole('button',{name:/Consider my choice/i}).click()
  await page.getByRole('button',{name:/Switch sides/i}).click()
  await expect(page.locator('.side-opposing')).toContainText('Show the prototype first')
  await page.getByRole('radio',{name:/Interviews might delay action/i}).check()
  await page.getByRole('button',{name:/See a possible revision/i}).click()
  await expect(page.locator('.revision-slip')).toContainText('stopping point for interviews')
  await expect(page.locator('.next-paths')).toContainText('Explore Startup Launchpad')
 })
})

test.describe('Colleges and Brands partner enquiry journeys',()=>{
 test('supports URL format preselection, invalid fallback, input validation, copy success and fallback',async ({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write'])

  // Invalid format fallback -> chapter
  await page.goto('/colleges?format=bogus#enquiry')
  const collegeActivities=await page.locator('ul.rows h3').allTextContents()
  expect(collegeActivities).toEqual([
   'Facilitate opposing views',
   'Test an assumption with peers',
   'Take a committee responsibility'
  ])
  await expect(page.getByLabel('Choose collaboration format')).toHaveValue('chapter')
  await expect(page.getByLabel('Prepared enquiry draft (read-only)')).toContainText('campus chapter')

  // Incoming valid discussion format from Switch Sides
  await page.goto('/colleges?format=discussion#enquiry')
  await expect(page.getByLabel('Choose collaboration format')).toHaveValue('discussion')
  await page.getByLabel('Learning objective (optional)').fill('Practise structured debate')
  await page.getByLabel('Approximate cohort (optional)').fill('   ')
  await page.getByLabel('Preferred month (optional)').fill('February 2027')

  const collegeDraft=page.getByLabel('Prepared enquiry draft (read-only)')
  await expect(collegeDraft).toContainText('Learning objective: Practise structured debate')
  await expect(collegeDraft).not.toContainText('Approximate cohort:')
  await expect(collegeDraft).toContainText('Preferred month: February 2027')

  // Verify WhatsApp URL contains zero user input
  const waLink=page.locator('#enquiry a[href^="https://wa.me/"]')
  await expect(waLink).toHaveAttribute('href','https://wa.me/918383848516')

  // Copy success
  await page.getByRole('button',{name:/Copy enquiry/i}).click()
  await expect(page.locator('.feedback-ok')).toContainText('Enquiry copied to clipboard')

  // Over-100-char validation
  await page.getByLabel('Learning objective (optional)').fill('a'.repeat(105))
  await expect(page.locator('#enquiry [role="alert"]')).toContainText('within 100 characters')
  await page.getByRole('button',{name:/Copy enquiry/i}).click()
  await expect(page.getByLabel('Learning objective (optional)')).toBeFocused()

  // Reset
  await page.getByRole('button',{name:/Reset/i}).click()
  await expect(page.getByLabel('Choose collaboration format')).toHaveValue('chapter')
  await expect(page.getByLabel('Learning objective (optional)')).toHaveValue('')

  // Brands route & copy rejection recovery
  await page.goto('/brands?format=sponsorship#enquiry')
  await expect(page.getByLabel('Choose collaboration format')).toHaveValue('sponsorship')
  await page.getByLabel('Objective (optional)').fill('Sponsor student challenge materials')
  await page.evaluate(()=>{
   Object.defineProperty(navigator,'clipboard',{
    configurable:true,
    value:{writeText:()=>Promise.reject(new Error('Denied'))}
   })
  })
  await page.getByRole('button',{name:/Copy enquiry/i}).click()
  await expect(page.locator('#enquiry [role="alert"]')).toContainText('Automatic copy was unavailable')
  await expect(page.getByLabel('Prepared enquiry draft (read-only)')).toBeFocused()
 })

 test('respects reduced motion preference',async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  const tableDuration=await page.locator('.table-surface').evaluate(el=>getComputedStyle(el).transitionDuration)
  expect(tableDuration).toBe('0s')
  await page.goto('/switch-sides')
  const duration=await page.locator('.button').first().evaluate(el=>getComputedStyle(el).transitionDuration)
  expect(duration).toBe('0s')
 })
})

const screenshotDir=process.env.SCREENSHOT_DIR

if(screenshotDir){
 test.describe('visual verification screenshots',()=>{
  test('captures desktop and mobile views including interactive states',async ({page})=>{
   await page.setViewportSize({width:1440,height:900})
   await page.goto('/',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/home-1440.png`,fullPage:true})

   await page.goto('/opportunities',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/opportunities-1440.png`,fullPage:true})

   await page.goto('/switch-sides',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/switch-sides-step1-1440.png`,fullPage:true})
   await page.getByRole('button',{name:/Start practice/i}).click()
   await page.getByRole('radio',{name:/Reserve one meeting/i}).check()
   await page.getByRole('button',{name:/Consider my choice/i}).click()
   await page.getByRole('button',{name:/Switch sides/i}).click()
   await page.screenshot({path:`${screenshotDir}/switch-sides-step3-1440.png`,fullPage:true})
   await page.getByRole('radio',{name:/Beginners might feel separated/i}).check()
   await page.getByRole('button',{name:/See a possible revision/i}).click()
   await page.screenshot({path:`${screenshotDir}/switch-sides-step4-1440.png`,fullPage:true})

   await page.goto('/colleges?format=discussion#enquiry',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/colleges-1440.png`,fullPage:true})

   await page.goto('/brands?format=challenge#enquiry',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/brands-1440.png`,fullPage:true})

   await page.setViewportSize({width:390,height:844})
   await page.goto('/',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/home-390.png`,fullPage:true})

   await page.goto('/opportunities',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/opportunities-390.png`,fullPage:true})

   await page.goto('/switch-sides',{waitUntil:'networkidle'})
   await page.getByRole('button',{name:/Start practice/i}).click()
   await page.getByRole('radio',{name:/Reserve one meeting/i}).check()
   await page.getByRole('button',{name:/Consider my choice/i}).click()
   await page.getByRole('button',{name:/Switch sides/i}).click()
   await page.screenshot({path:`${screenshotDir}/switch-sides-step3-390.png`,fullPage:true})

   await page.goto('/colleges',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/colleges-390.png`,fullPage:true})

   await page.goto('/brands',{waitUntil:'networkidle'})
   await page.screenshot({path:`${screenshotDir}/brands-390.png`,fullPage:true})
  })
 })
}

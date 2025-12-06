const{test , expect}=require('@playwright/test');
test('frames',async({page})=>{
await page.goto('https://demo.automationtesting.in/Frames.html');
const allframes=await page.frames()
console.log("Number of frames:",allframes.length)

})

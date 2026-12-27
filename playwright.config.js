const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({ testDir:'./specs', timeout:60000, workers:1, retries:0, forbidOnly:!!process.env.CI,
 reporter:[['list'],['html',{open:'never'}],['json',{outputFile:'results/automated.json'}]],
 use:{baseURL:process.env.BASE_URL || 'https://mellow-gnome-bdd6eb.netlify.app/',channel:'chrome',screenshot:'only-on-failure',trace:'retain-on-failure',acceptDownloads:true},
 projects:[{name:'tablet-portrait',use:{viewport:{width:820,height:1180},hasTouch:true,isMobile:true}},
 {name:'tablet-landscape',use:{viewport:{width:1180,height:820},hasTouch:true,isMobile:true}},
 {name:'desktop',use:{viewport:{width:1440,height:900}}}] });

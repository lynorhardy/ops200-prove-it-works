const express = require('express');
const expect = require('chai').expect;
const path = require('path');
const { chromium } = require('playwright');

const app = express();
app.use(express.static(path.join(process.cwd(), 'dist')));
app.use(express.static(path.join(process.cwd(), 'public')));

const url = 'http://localhost:3000';

describe('End to End Tests', function () {
  this.timeout(10000);

  let httpServer = null;
  let browser = null;
  let page = null;

  before(async () => {
    httpServer = app.listen(3000);
    browser = await chromium.launch();
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto(url);
  });

  afterEach(async () => {
    await page.close();
  });

  after(async () => {
    await browser.close();
    httpServer.close();
  });

  it('should contain a <h1> element for the page title', async () => {
    await page.waitForSelector('h1', { timeout: 2000 });
    const header = await page.locator('h1').textContent();
    expect(header).to.not.be.null;
    expect(header.trim()).to.equal('Mortgage Calculator');
  });

  it('should contain a Calculate button', async () => {
    await page.waitForSelector('#calculate', { timeout: 2000 });
    const buttonText = await page.locator('#calculate').textContent();
    expect(buttonText).to.not.be.null;
    expect(buttonText.trim()).to.equal('Calculate');
  });

  it('should contain a principal input field', async () => {
    await page.waitForSelector('input[name=principal]', { timeout: 2000 });
    const count = await page.locator('input[name=principal]').count();
    expect(count).to.equal(1);
  });

  it('should contain an interest rate input field', async () => {
    await page.waitForSelector('input[name=interestRate]', { timeout: 2000 });
    const count = await page.locator('input[name=interestRate]').count();
    expect(count).to.equal(1);
  });

  it('should contain a loan term input field', async () => {
    await page.waitForSelector('input[name=loanTerm]', { timeout: 2000 });
    const count = await page.locator('input[name=loanTerm]').count();
    expect(count).to.equal(1);
  });

  it('should contain a period dropdown', async () => {
    await page.waitForSelector('select[name=period]', { timeout: 2000 });
    const count = await page.locator('select[name=period]').count();
    expect(count).to.equal(1);
  });

  it('should contain Monthly and Quarterly options in the dropdown', async () => {
    await page.waitForSelector('select[name=period]', { timeout: 2000 });
    const options = await page.locator('select[name=period] option').allTextContents();
    expect(options).to.include('Monthly');
    expect(options).to.include('Quarterly');
  });

  it('should contain an output area', async () => {
    await page.waitForSelector('#output', { timeout: 2000 });
    const count = await page.locator('#output').count();
    expect(count).to.equal(1);
  });

  it('should correctly calculate mortgage', async () => {
    await page.fill('input[name=principal]', '300000');
    await page.fill('input[name=interestRate]', '3.75');
    await page.fill('input[name=loanTerm]', '30');
    await page.selectOption('select[name=period]', '12');
    await page.click('#calculate');
    await page.waitForSelector('#output', { timeout: 4000 });

    const outputText = await page.locator('#output').textContent();
    expect(outputText.trim()).to.equal('$1389.35');
  }).timeout(6500);
});
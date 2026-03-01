import * as chai from 'chai';

const assert = chai.assert;
const expect = chai.expect;
chai.should();
// this test suite demonstrates the use of assert, expect and should interfaces :) 
describe('Chai practice :) - Page Argentina.gob.ar', () => {
    before(async () => {
        await browser.url('https://www.argentina.gob.ar');
    });

    it('Validate URL using expect', async () => {
        const currentUrl = await browser.getUrl();
        expect(currentUrl).to.include('argentina.gob.ar');
    });

    it('Validate URL using assert', async () => {
        const currentUrl = await browser.getUrl();
        assert.include(currentUrl, 'argentina.gob.ar');
    });

    it('Validate URL using should', async () => {
        const currentUrl = await browser.getUrl();
        currentUrl.should.include('argentina.gob.ar');
    });
});
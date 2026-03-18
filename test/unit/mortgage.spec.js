const expect = require('chai').expect;
const Mortgage = require('../../src/js/lib/mortgage');

describe('Mortgage Calculator', () => {
  let mortgage = null;

  beforeEach(() => {
    mortgage = new Mortgage(300000, 3.75, 30, 12);
  });

  it('should create a Mortgage instance', () => {
    expect(mortgage).to.be.an.instanceof(Mortgage);
  });

  it('should have a monthlyPayment function', () => {
    expect(mortgage.monthlyPayment).to.exist;
  });

  it('should return a value when monthlyPayment is called', () => {
    const result = mortgage.monthlyPayment();
    expect(result).to.exist;
  });

  it('should calculate the correct monthly payment', () => {
    const result = mortgage.monthlyPayment();
    expect(result).to.equal('1389.35');
  });
});
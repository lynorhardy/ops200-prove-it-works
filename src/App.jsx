import React, { Component } from 'react';
import Mortgage from './js/mortgage-ui.js';

export default class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      principal: 0,
      interestRate: 0,
      loanTerm: 0,
      period: 12
    };

    this.handleChange = this.handleChange.bind(this);
    this.calculateMonthlyPayment = this.calculateMonthlyPayment.bind(this);
  }

  handleChange(event) {
    switch (event.target.name) {
      case 'principal':
        this.setState({ principal: Number(event.target.value) });
        break;
      case 'interestRate':
        this.setState({ interestRate: Number(event.target.value) });
        break;
      case 'loanTerm':
        this.setState({ loanTerm: Number(event.target.value) });
        break;
      case 'period':
        this.setState({ period: Number(event.target.value) });
        break;
      default:
        break;
    }
  }

  calculateMonthlyPayment() {
    const mortgage = new Mortgage(
      this.state.principal,
      this.state.interestRate,
      this.state.loanTerm,
      this.state.period
    );

    const monthlyPayment = mortgage.monthlyPayment();
    const output = document.getElementById('output');
    output.innerText = '$' + monthlyPayment;
  }

  render() {
    return (
      <div className="App">
        <h1>Mortgage Calculator</h1>

        <input name="principal" onChange={this.handleChange} />
        <input name="interestRate" onChange={this.handleChange} />
        <input name="loanTerm" onChange={this.handleChange} />

        <select name="period" onChange={this.handleChange}>
          <option value="12">Monthly</option>
          <option value="4">Quarterly</option>
        </select>

        <button id="calculate" onClick={this.calculateMonthlyPayment}>
          Calculate
        </button>

        <p id="output" style={{ minHeight: '1.5em' }}></p>
      </div>
    );
  }
}
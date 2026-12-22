import { calculateInvestmentResults, formatter } from '../util/investment.js';

function Output({ userInput }) {
    if (userInput.duration <= 0) {
        return <p>Type in how many years you want to invest by using the duration box.</p>;
    }
    
    const results = calculateInvestmentResults(userInput);
    console.log(results);
    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest(Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {results.map((row, year) => (
                    <tr key={year}>
                        <td>{row.year}</td>
                        <td>{formatter.format(row.valueEndOfYear)}</td>
                        <td>{formatter.format(row.interest)}</td>
                        <td>{formatter.format(row.valueEndOfYear - (userInput.initialInvestment + row.annualInvestment * row.year))}</td>
                        <td>{formatter.format(userInput.initialInvestment + row.annualInvestment * row.year)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default Output;
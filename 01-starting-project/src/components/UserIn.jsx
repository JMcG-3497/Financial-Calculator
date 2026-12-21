function UserIn({userInput, onChange}) {
    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label>Initial Investment</label>
                    <input type="number" value={userInput.initialInvestment} onChange={(e) => setUserInput({...userInput, initialInvestment: Number(e.target.value)})}/>
                </p>
                <p>
                    <label>Annual Investment</label>
                    <input type="number" />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label>Expected Return</label>
                    <input type="number" />
                </p>
                <p>
                    <label>Duration</label>
                    <input type="number" />
                </p>
            </div>
        </section>
    )
}

export default UserIn;
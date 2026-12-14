// Marcadores de saldo y apostado. Solo pinta lo que recibe por props
type BalanceProps = {
    balance: number;
    totalBet: number;
};

function Balance({ balance, totalBet }: BalanceProps) {
    return (
        <div className="balance">
            <div className="balance-card balance-main">
                <span className="balance-chip gold" />
                <div className="balance-text">
                    <span className="balance-label">Saldo</span>
                    <span className="balance-value">{balance}</span>
                </div>
            </div>

            <div className="balance-card balance-bet">
                <span className="balance-chip red" />
                <div className="balance-text">
                    <span className="balance-label">Apostado</span>
                    <span className="balance-value">{totalBet}</span>
                </div>
            </div>
        </div>
    );
}

export default Balance;
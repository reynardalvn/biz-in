import { useState } from 'react';
import { Landmark } from 'lucide-react';
import { useGame } from '../store';
import { LOAN_TERMS, businessLoanQuote, creditLimit, loanRate, monthlyDebt, totalDebt } from '../engine/finance';
import { repayLoan, takeLoan } from '../engine/actions';
import { fmtDate } from '../engine/sim';
import { Bar, Info, Page, pct, usd } from './common';

export default function Bank() {
  const g = useGame(s => s.game)!; const act = useGame(s => s.act); useGame(s => s.rev);
  const debt = totalDebt(g); const mDebt = monthlyDebt(g); const limit = creditLimit(g);
  const misses = g.loans.reduce((a, l) => a + l.missed, 0);
  const [amount, setAmount] = useState(String(Math.max(1000, Math.min(5000, Math.floor(limit / 500) * 500))));
  const [term, setTerm] = useState<number>(24);
  const amt = Math.max(0, Math.floor(+(amount || 0)));
  const tooLow = amt < 1000; const tooHigh = amt > limit; const canBorrow = !tooLow && !tooHigh;
  const quote = businessLoanQuote(g, amt, term);
  return <Page title="Bank & loans" sub="Borrow to expand, then repay monthly from cash. Interest is a real cost, and missing a payment adds fees and raises your future rates.">
    <div className="grid g4" style={{ marginBottom: 16 }}>
      <div className="tile t-lav"><div className="lbl">Outstanding loans<Info k="loans" /></div><div className="val">{usd(debt)}</div><div className="sm">{g.loans.length ? `${g.loans.length} active loan${g.loans.length > 1 ? 's' : ''}` : 'No loans yet'}</div></div>
      <div className="tile t-yellow"><div className="lbl">Monthly payments<Info k="interest" /></div><div className="val">{usd(mDebt)}</div><div className="sm">Leaves cash at month end</div></div>
      <div className="tile t-green"><div className="lbl">Credit available</div><div className="val">{usd(limit)}</div><div className="sm">Based on sales, profits &amp; existing debt</div></div>
      <div className="tile t-blue"><div className="lbl">Your rate at 24 months</div><div className="val">{pct(loanRate(g, 24), 1)}</div><div className="sm">Bank base rate {pct(g.economy.interest, 1)} · {misses ? `${misses} missed payment${misses > 1 ? 's' : ''}` : 'no missed payments'}</div></div>
    </div>
    <div className="grid g-main">
      <div className="card">
        <h3><Landmark size={20} />Loan calculator</h3>
        <p className="muted" style={{ margin: '-4px 0 16px', fontSize: 14 }}>See the real cost before you borrow. Shorter terms cost less interest overall but more each month.</p>
        <div className="grid g2" style={{ marginBottom: 16 }}>
          <label className="field">Amount to borrow<input className="inp" type="number" min={1000} max={Math.max(1000, limit)} step={500} value={amount} onChange={e => setAmount(e.target.value)} aria-label="Loan amount" /></label>
          <div className="field">Term<div className="tabs" role="group" aria-label="Loan term">{LOAN_TERMS.map(t => <button key={t} type="button" className={term === t ? 'on' : ''} onClick={() => setTerm(t)} aria-pressed={term === t}>{t} mo</button>)}</div></div>
        </div>
        {tooHigh && <div className="note" style={{ marginBottom: 12 }}>The bank has approved up to {usd(limit)} more in new borrowing. Lower the amount or pay down an existing loan first.</div>}
        {tooLow && <div className="note" style={{ marginBottom: 12 }}>The smallest loan is {usd(1000)}.</div>}
        <div className="kv"><span>Annual interest rate</span><span>{pct(quote.rate, 2)}</span></div>
        <div className="kv"><span>Monthly payment</span><span style={{ fontSize: 20 }}>{usd(quote.monthlyPayment, 2)}</span></div>
        <div className="kv"><span>Total interest over {term} months</span><span>{usd(quote.totalInterest, 2)}</span></div>
        <div className="kv"><span>Total repaid</span><span>{usd(quote.totalRepay, 2)}</span></div>
        <p className="muted" style={{ fontSize: 12, margin: '12px 0' }}>Payments leave your cash at month end. A missed payment adds that month’s interest and a 1% late fee to the balance, stretches the term by a month, and raises future rates. You can repay in full at any time.</p>
        <button className="btn" disabled={!canBorrow} onClick={() => act(s => takeLoan(s, amt, term))}>Accept loan · {usd(quote.monthlyPayment, 2)}/mo</button>
      </div>
      <div className="stack">
        <h2 style={{ fontSize: 24, margin: '0 0 4px' }}>Your loans</h2>
        {!g.loans.length && <div className="empty">No loans yet. Use the calculator to see the real monthly cost before borrowing.</div>}
        {g.loans.map(l => {
          const paid = Math.max(0, Math.min(1, 1 - l.balance / Math.max(1, l.principal)));
          const short = g.bal.cash < l.balance;
          return <div className="card" key={l.id}>
            <div className="row between wrap"><h3 style={{ margin: 0 }}>{l.name}</h3><span className={'pill ' + (l.kind === 'property' ? 'l' : 'b')}>{l.kind === 'property' ? 'Mortgage' : 'Business loan'}</span></div>
            <div className="kv" style={{ marginTop: 8 }}><span>Balance</span><span>{usd(l.balance)}</span></div>
            <div className="kv"><span>Interest rate</span><span>{pct(l.rate, 2)}</span></div>
            <div className="kv"><span>Monthly payment</span><span>{usd(l.monthlyPayment, 2)}</span></div>
            <div className="kv"><span>Months left</span><span>{l.monthsLeft} of {l.termMonths}</span></div>
            {l.missed > 0 && <div className="warn" style={{ marginTop: 8 }}>{l.missed} missed payment{l.missed > 1 ? 's' : ''}. Future rates are higher until you catch up.</div>}
            <div className="muted" style={{ fontSize: 12, margin: '8px 0 4px' }}>{Math.round(paid * 100)}% of principal repaid · started {fmtDate(l.startDay)}</div>
            <Bar v={paid} color={paid >= 0.6 ? 'g' : ''} />
            <div className="row between wrap" style={{ marginTop: 12 }}>
              <span className="muted" style={{ fontSize: 12 }}>Paying off saves future interest.</span>
              <button className="btn sm ghost" disabled={short} onClick={() => act(s => repayLoan(s, l.id))}>Repay {usd(l.balance)}</button>
            </div>
            {short && <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>You need {usd(l.balance - g.bal.cash)} more cash to pay this off.</div>}
          </div>;
        })}
      </div>
    </div>
  </Page>;
}

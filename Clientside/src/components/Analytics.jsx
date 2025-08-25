import React from 'react'
import { Progress } from 'antd'

const Analytics = ({ allTransaction }) => {
    //CATEGORIES
    const categories = ['salary', 'tip', 'project', 'food', 'movie', 'bills', 'medical', 'fee', 'tax'];
    const totalTransaction = allTransaction.length;

    const totalIncomeTransactions = allTransaction.filter(transaction => transaction.type === "income");

    const totalExpenseTransactions = allTransaction.filter(transaction => transaction.type === "expense");

    const totalIncomePercent = (totalIncomeTransactions.length / totalTransaction) * 100;

    const totalExpensePercent = (totalExpenseTransactions.length / totalTransaction) * 100;
    // --------------------------------------------------------------------

    // total turnover
    const totalTurnover = allTransaction.reduce((acc, transaction) => acc + transaction.amount, 0);

    const totalIncomeTurnover = allTransaction.filter(transaction => transaction.type === "income").reduce((acc, transaction) => acc + transaction.amount, 0);

    const totalExpenseTurnover = allTransaction.filter(transaction => transaction.type === "expense").reduce((acc, transaction) => acc + transaction.amount, 0);

    const totalIncomeTurnoverPercent = (totalIncomeTurnover / totalTurnover) * 100;

    const totalExpenseTurnoverPercent = (totalExpenseTurnover / totalTurnover) * 100;
    return (
        <>
            {/* Summary Cards */}
            <div className='row mt-4'>
                <div className='col-md-6 mb-3'>
                    <div className='card glass-effect h-100'>
                        <div className='card-header text-center' style={{ background: 'rgba(46, 139, 87, 0.2)', color: '#2E8B57', fontWeight: 'bold' }}>
                            📊 Total Transactions: {totalTransaction}
                        </div>
                        <div className='card-body text-center'>
                            <div className='row text-center mb-3'>
                                <div className='col-6'>
                                    <h6 className='text-success mb-1'>Income</h6>
                                    <h4 className='text-success'>{totalIncomeTransactions.length}</h4>
                                    <Progress 
                                        type='circle'
                                        strokeColor={'#28a745'}
                                        width={80}
                                        percent={totalIncomePercent.toFixed(0)}
                                        format={percent => `${percent}%`}
                                    />
                                </div>
                                <div className='col-6'>
                                    <h6 className='text-danger mb-1'>Expense</h6>
                                    <h4 className='text-danger'>{totalExpenseTransactions.length}</h4>
                                    <Progress 
                                        type='circle'
                                        strokeColor={'#dc3545'}
                                        width={80}
                                        percent={totalExpensePercent.toFixed(0)}
                                        format={percent => `${percent}%`}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='col-md-6 mb-3'>
                    <div className='card glass-effect h-100'>
                        <div className='card-header text-center' style={{ background: 'rgba(46, 139, 87, 0.2)', color: '#2E8B57', fontWeight: 'bold' }}>
                            💰 Total Turnover: ₹{totalTurnover}
                        </div>
                        <div className='card-body text-center'>
                            <div className='row text-center mb-3'>
                                <div className='col-6'>
                                    <h6 className='text-success mb-1'>Income</h6>
                                    <h4 className='text-success'>₹{totalIncomeTurnover}</h4>
                                    <Progress 
                                        type='circle'
                                        strokeColor={'#28a745'}
                                        width={80}
                                        percent={totalIncomeTurnoverPercent.toFixed(0)}
                                        format={percent => `${percent}%`}
                                    />
                                </div>
                                <div className='col-6'>
                                    <h6 className='text-danger mb-1'>Expense</h6>
                                    <h4 className='text-danger'>₹{totalExpenseTurnover}</h4>
                                    <Progress 
                                        type='circle'
                                        strokeColor={'#dc3545'}
                                        width={80}
                                        percent={totalExpenseTurnoverPercent.toFixed(0)}
                                        format={percent => `${percent}%`}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Analysis */}
            <div className='row mt-4'>
                <div className='col-md-6 mb-4'>
                    <div className='card glass-effect'>
                        <div className='card-header text-center' style={{ background: 'rgba(40, 167, 69, 0.2)', color: '#28a745', fontWeight: 'bold' }}>
                            📈 Categorywise Income Analysis
                        </div>
                        <div className='card-body'>
                            {categories.map(category => {
                                const amount = allTransaction
                                    .filter((transaction) => transaction.type === 'income' && transaction.category === category)
                                    .reduce((acc, transaction) => acc + transaction.amount, 0);
                                return (
                                    amount > 0 && (
                                        <div key={category} className='mb-3'>
                                            <div className='d-flex justify-content-between align-items-center mb-1'>
                                                <h6 className='mb-0 text-capitalize' style={{ color: '#2E8B57' }}>{category}</h6>
                                                <span className='text-success'>₹{amount}</span>
                                            </div>
                                            <Progress
                                                strokeColor={{
                                                    '0%': '#28a745',
                                                    '100%': '#20c997',
                                                }}
                                                percent={((amount / totalIncomeTurnover) * 100).toFixed(0)}
                                                showInfo={true}
                                                format={percent => `${percent}%`}
                                            />
                                        </div>
                                    )
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div className='col-md-6 mb-4'>
                    <div className='card glass-effect'>
                        <div className='card-header text-center' style={{ background: 'rgba(220, 53, 69, 0.2)', color: '#dc3545', fontWeight: 'bold' }}>
                            📉 Categorywise Expense Analysis
                        </div>
                        <div className='card-body'>
                            {categories.map(category => {
                                const amount = allTransaction
                                    .filter((transaction) => transaction.type === 'expense' && transaction.category === category)
                                    .reduce((acc, transaction) => acc + transaction.amount, 0);
                                return (
                                    amount > 0 && (
                                        <div key={category} className='mb-3'>
                                            <div className='d-flex justify-content-between align-items-center mb-1'>
                                                <h6 className='mb-0 text-capitalize' style={{ color: '#dc3545' }}>{category}</h6>
                                                <span className='text-danger'>₹{amount}</span>
                                            </div>
                                            <Progress
                                                strokeColor={{
                                                    '0%': '#dc3545',
                                                    '100%': '#fd7e14',
                                                }}
                                                percent={((amount / totalExpenseTurnover) * 100).toFixed(0)}
                                                showInfo={true}
                                                format={percent => `${percent}%`}
                                            />
                                        </div>
                                    )
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Analytics

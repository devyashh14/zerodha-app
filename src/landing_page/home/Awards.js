import React from 'react';

const Awards =() => {
  return (
    <div className='container mt-5'>
      <div className='row'>
        <div className='col-6 p-5 mt-5'>
        <img src='media/images/largestBroker.svg' alt='Award 1' />
        </div>
        <div className='col-6 p-5'>
        <h1>Largest Broker in India</h1>
        <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all trading volume in India by trading and investing in:</p>
        
        <div className='row'>
          <div className='col-6'>
            <ul>
          <li>
            <p>Futures and Options</p>
          </li>
          <li>
            <p>Commodities derivatives</p>
          </li>
          <li>
            <p>Currency derivatives</p>
          </li>
        </ul>
          </div>
           <div className='col-6'>
            <ul>
          <li>
            <p>Stocks & IPOs</p>
          </li>
          <li>
            <p>Direct mutual funds</p>
          </li>
          <li>
            <p>Bonds and government securities</p>
          </li>
        </ul>
           </div>
       
        
        </div>
        <img src='media/images/pressLogos.png' style={{width: "90%"}}/>
        </div>
      </div>
      
     
    </div>
  );
};

export default Awards; 
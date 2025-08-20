import { useState } from 'react'
import { InputBox } from './components/index.js'
import useCurrencyInfo from "./hooks/useCurrencyInfo"
import './App.css'

function App() {
  const [inputAmount, setInputAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr"); 
  const [convertedAmount,setConvertedAmount ] = useState("");

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);//returns array of currency

  const swap= ()=>{
    setFrom(to);
    setTo(from);
    setConvertedAmount(inputAmount);
    setInputAmount(convertedAmount);

  }

  const convert= ()=>{
      setConvertedAmount(Number(inputAmount) * currencyInfo[to]);
  }

  return (
        <div
            // className="w-full h-screen flex flex-wrap justify-center items-center bg-cover  bg-no-repeat"
            className="fixed inset-0 bg-cover bg-center"//inset-0 means mujhe shrink kar dijiye apne parent ke respect mein and ye tabhi work karta hai jab position property bhi lagi ho{absolute, relative, fixed, sticky}
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg')`,
            }}
        >
            <div 
            // className="w-full "
            className="flex items-center justify-center h-full"
            >
                <div className="w-full max-w-md mx-auto border border-gray-600 rounded-lg p-5 backdrop-blur-sm bg-white/30">  
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label='From'
                                amount={inputAmount}
                                placeHolder='Enter Amount'
                                currencyOptions={options}
                                onCurrencyChange={(currency)=>setFrom(currency)}
                                selectCurrency={from}
                                onAmountChange={(amount)=>setInputAmount(amount)}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-full bg-blue-600 text-white px-2 py-0.5 cursor-pointer"
                                onClick={()=> swap()}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-down-icon lucide-arrow-up-down"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label='To'
                                amount={convertedAmount}
                                placeHolder='converted Amount'
                                currencyOptions={options}
                                onCurrencyChange={(currency)=>setTo(currency)}
                                selectCurrency={to}                                    
                            />
                        </div>
                        <button type='submit' className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg cursor-pointer">
                            Convert {from.toUpperCase()} to {to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );

}
export default App
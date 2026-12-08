
import { RevenueCard } from './components/RevenueCard';
import './App.css'

function App() {
  return (
    <>
      <RevenueCard
        title="Amount pending"
        amount="92312.20"
        orderCount={13} />
    </>
  )
}

export default App

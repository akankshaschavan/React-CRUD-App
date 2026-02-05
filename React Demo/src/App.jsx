import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import Welcome from './pages/Welcome'
import { AddCustomerPage } from './pages/AddCustomerPage'
import { UpdateCustomerPage } from './pages/UpdateCustomerPage'
import { DeleteCustomerPage } from './pages/DeleteCustomerPage'
import { SearchCustomer } from './pages/SearchCustomer'
import ViewCustomers from './pages/ViewCustomers'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Welcome />} />
        {/* Short routes requested */}
        <Route path="/view" element={<ViewCustomers />} />
        <Route path="/add" element={<AddCustomerPage />} />
        <Route path="/update" element={<UpdateCustomerPage />} />
        <Route path="/delete" element={<DeleteCustomerPage />} />
        <Route path="/search" element={<SearchCustomer />} />
        {/* Existing /customers/* routes kept for compatibility */}
        <Route path="/customers" element={<ViewCustomers />} />
        <Route path="/customers/add" element={<AddCustomerPage />} />
        <Route path="/customers/update" element={<UpdateCustomerPage />} />
        <Route path="/customers/delete" element={<DeleteCustomerPage />} />
        <Route path="/customers/search" element={<SearchCustomer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

import { useQuery, useMutation } from 'react-query'
import { FileText, Download } from 'lucide-react'
import { reportsAPI } from '../../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

function Reports() {
  const { data: salesData } = useQuery('sales-stats', () => reportsAPI.getSales())
  const { data: topProducts } = useQuery('top-products', () => reportsAPI.getTopProducts({ limit: 10 }))
  const generateMutation = useMutation(reportsAPI.generateDaily, {
    onSuccess: () => {
      alert('Daily report generated successfully!')
    },
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Reports</h2>
        <button onClick={() => generateMutation.mutate()} className="btn-primary flex items-center space-x-2">
          <FileText className="w-5 h-5" />
          <span>Generate Daily Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Sales Statistics</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Total Revenue:</span>
              <span className="font-bold">ETB {salesData?.data?.totalRevenue?.toLocaleString() || '0'}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Orders:</span>
              <span className="font-bold">{salesData?.data?.totalSales || 0}</span>
            </div>
            <div className="flex justify-between">
              <span>Pending:</span>
              <span className="font-bold">{salesData?.data?.pendingOrders || 0}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipped:</span>
              <span className="font-bold">{salesData?.data?.shippedOrders || 0}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivered:</span>
              <span className="font-bold">{salesData?.data?.deliveredOrders || 0}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">Top Products</h3>
          <div className="space-y-2">
            {topProducts?.data?.slice(0, 5).map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm">{item.product?.name || 'N/A'}</span>
                <span className="font-semibold">ETB {item.revenue?.toLocaleString() || '0'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-bold mb-4">Order Status Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={[
            { name: 'Pending', value: salesData?.data?.pendingOrders || 0 },
            { name: 'Shipped', value: salesData?.data?.shippedOrders || 0 },
            { name: 'Delivered', value: salesData?.data?.deliveredOrders || 0 },
          ]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Reports



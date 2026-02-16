import { useEffect, useState } from 'react';
import { getCategories, getSubcategories, getProducts } from '../api/axios';

import {
  Tag,
  FolderTree,
  Package,
  TrendingUp,
} from 'lucide-react';

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';

export default function Dashboard() {

  const [stats, setStats] = useState({
    categories: 0,
    subcategories: 0,
    products: 0,
    activeProducts: 0,
  });

  const [recentProducts, setRecentProducts] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = [
    '#3B82F6',
    '#8B5CF6',
    '#10B981',
    '#F59E0B',
    '#EF4444',
  ];

  useEffect(() => {

    const fetchStats = async () => {

      try {

        const [catRes, subRes, proRes] = await Promise.all([
          getCategories(),
          getSubcategories(),
          getProducts(),
        ]);

        const categories = catRes.data.data;
        const subcategories = subRes.data.data;
        const products = proRes.data.data;

        const active = products.filter(
          (p) => p.status === 'active'
        ).length;

        const inactive = products.length - active;

        setStats({
          categories: categories.length,
          subcategories: subcategories.length,
          products: products.length,
          activeProducts: active,
        });

        setRecentProducts(products.slice(0, 5));

        setChartData([
          { name: 'Categories', value: categories.length },
          { name: 'Subcategories', value: subcategories.length },
          { name: 'Products', value: products.length },
          { name: 'Active', value: active },
          { name: 'Inactive', value: inactive },
        ]);

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);

      }

    };

    fetchStats();

  }, []);

  const statCards = [
    {
      label: 'Total Categories',
      value: stats.categories,
      icon: Tag,
      bg: 'bg-blue-100 dark:bg-blue-900',
      text: 'text-blue-600',
    },
    {
      label: 'Subcategories',
      value: stats.subcategories,
      icon: FolderTree,
      bg: 'bg-purple-100 dark:bg-purple-900',
      text: 'text-purple-600',
    },
    {
      label: 'Total Products',
      value: stats.products,
      icon: Package,
      bg: 'bg-green-100 dark:bg-green-900',
      text: 'text-green-600',
    },
    {
      label: 'Active Products',
      value: stats.activeProducts,
      icon: TrendingUp,
      bg: 'bg-orange-100 dark:bg-orange-900',
      text: 'text-orange-600',
    },
  ];

  if (loading) {

    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  }

  return (

    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h2>

        <p className="text-gray-500 dark:text-gray-400">
          Welcome back, Admin
        </p>
      </div>


      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {statCards.map(
          ({ label, value, icon: Icon, bg, text }) => (

            <div
              key={label}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {label}
                  </p>

                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {value}
                  </p>

                </div>

                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bg}`}>

                  <Icon className={text} size={22} />

                </div>

              </div>

            </div>

          )
        )}

      </div>


      {/* Pie Chart */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">

        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Products Overview
        </h3>

        <div className="w-full h-[320px]">

          <ResponsiveContainer>

            <PieChart>

              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={110}
                innerRadius={60}
                paddingAngle={5}
                dataKey="value"
              >

                {chartData.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* Recent Products Table */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">

        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Recent Products
        </h3>

        {recentProducts.length === 0 ? (

          <p className="text-gray-400 text-center py-6">
            No products found
          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead>

                <tr className="border-b border-gray-200 dark:border-gray-700">

                  <th className="text-left py-3 text-gray-500">
                    Name
                  </th>

                  <th className="text-left py-3 text-gray-500">
                    Category
                  </th>

                  <th className="text-left py-3 text-gray-500">
                    Price
                  </th>

                  <th className="text-left py-3 text-gray-500">
                    Stock
                  </th>

                  <th className="text-left py-3 text-gray-500">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {recentProducts.map((product) => (

                  <tr
                    key={product._id}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >

                    <td className="py-3 font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </td>

                    <td className="text-gray-600 dark:text-gray-400">
                      {product.category?.name}
                    </td>

                    <td className="text-gray-600 dark:text-gray-400">
                      ${product.price}
                    </td>

                    <td className="text-gray-600 dark:text-gray-400">
                      {product.stock}
                    </td>

                    <td>

                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>

                        {product.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}

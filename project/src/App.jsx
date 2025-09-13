import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  Plus,
  ChevronDown,
  ChevronUp,
  Star,
  Bell,
  Edit,
  Upload,
  Download,
  X,
  ChevronRight,
} from "lucide-react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

const InvoiceDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("3Months");
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      client: "Client A",
      amount: 125000,
      date: "2025-06-15",
      status: "Update Status",
    },
    {
      id: 2,
      client: "Client B",
      amount: 98000,
      date: "2025-06-18",
      status: "Unpaid",
    },
    {
      id: 3,
      client: "Client C",
      amount: 156000,
      date: "2025-06-20",
      status: "Disputed",
    },
    {
      id: 4,
      client: "Client D",
      amount: 87000,
      date: "2025-07-05",
      status: "Paid",
    },
    {
      id: 5,
      client: "Client E",
      amount: 210000,
      date: "2025-07-12",
      status: "Paid",
    },
    {
      id: 6,
      client: "Client F",
      amount: 115000,
      date: "2025-08-15",
      status: "Partially Paid",
    },
    {
      id: 7,
      client: "Client G",
      amount: 143000,
      date: "2025-08-18",
      status: "Paid",
    },
    {
      id: 8,
      client: "Client H",
      amount: 76000,
      date: "2025-08-22",
      status: "Overdue",
    },
    {
      id: 9,
      client: "Client I",
      amount: 189000,
      date: "2025-09-01",
      status: "Invoiced",
    },
    {
      id: 10,
      client: "Client J",
      amount: 95000,
      date: "2025-09-05",
      status: "Draft",
    },
    {
      id: 11,
      client: "Client K",
      amount: 132000,
      date: "2025-09-10",
      status: "Paid",
    },
    {
      id: 12,
      client: "Client L",
      amount: 185000,
      date: "2025-10-05",
      status: "Paid",
    },
    {
      id: 13,
      client: "Client M",
      amount: 92000,
      date: "2025-10-15",
      status: "Paid",
    },
    {
      id: 14,
      client: "Client N",
      amount: 145000,
      date: "2025-11-02",
      status: "Paid",
    },
    {
      id: 15,
      client: "Client O",
      amount: 110000,
      date: "2025-11-10",
      status: "Paid",
    },
    {
      id: 16,
      client: "Client P",
      amount: 195000,
      date: "2025-12-01",
      status: "Paid",
    },
    {
      id: 17,
      client: "Client Q",
      amount: 88000,
      date: "2024-01-22",
      status: "Paid",
    },
    {
      id: 18,
      client: "Client R",
      amount: 172000,
      date: "2024-03-14",
      status: "Overdue",
    },
    {
      id: 19,
      client: "Client S",
      amount: 139000,
      date: "2024-05-09",
      status: "Unpaid",
    },
    {
      id: 20,
      client: "Client T",
      amount: 101000,
      date: "2024-07-28",
      status: "Paid",
    },
    {
      id: 21,
      client: "Client U",
      amount: 92000,
      date: "2024-10-11",
      status: "Draft",
    },
    {
      id: 22,
      client: "Client V",
      amount: 186000,
      date: "2024-12-19",
      status: "Paid",
    },
    {
      id: 23,
      client: "Client W",
      amount: 99000,
      date: "2025-01-05",
      status: "Invoiced",
    },
    {
      id: 24,
      client: "Client X",
      amount: 175000,
      date: "2025-02-17",
      status: "Paid",
    },
    {
      id: 25,
      client: "Client Y",
      amount: 117000,
      date: "2025-03-08",
      status: "Partially Paid",
    },
    {
      id: 26,
      client: "Client Z",
      amount: 154000,
      date: "2025-04-21",
      status: "Overdue",
    },
    {
      id: 27,
      client: "Client AA",
      amount: 133000,
      date: "2025-05-10",
      status: "Paid",
    },
  ]);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [invoicesCollapsed, setInvoicesCollapsed] = useState(false);
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");
  const [chartStartIndex, setChartStartIndex] = useState(0);
  const [selectedYear, setSelectedYear] = useState(2025);

  // Form state for creating invoices
  const [formData, setFormData] = useState({
    client: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    status: "Update Status",
  });

  // Filter invoices based on selected period and year
  const getFilteredInvoices = () => {
    let filteredInvoices = [...invoices];

    // Filter by year first
    filteredInvoices = filteredInvoices.filter((inv) => {
      const invDate = new Date(inv.date);
      return invDate.getFullYear() === selectedYear;
    });

    // Filter by period
    const currentDate = new Date();

    if (selectedPeriod === "1Month") {
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(currentDate.getMonth() - 1);
      filteredInvoices = filteredInvoices.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate >= oneMonthAgo && invDate <= currentDate;
      });
    } else if (selectedPeriod === "3Months") {
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(currentDate.getMonth() - 3);
      filteredInvoices = filteredInvoices.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate >= threeMonthsAgo && invDate <= currentDate;
      });
    } else if (selectedPeriod === "1Year") {
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(currentDate.getFullYear() - 1);
      filteredInvoices = filteredInvoices.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate >= oneYearAgo && invDate <= currentDate;
      });
    } else if (
      selectedPeriod === "Custom" &&
      customStartDate &&
      customEndDate
    ) {
      const startDate = new Date(customStartDate);
      const endDate = new Date(customEndDate);

      filteredInvoices = filteredInvoices.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate >= startDate && invDate <= endDate;
      });
    }

    return filteredInvoices;
  };

  // Calculate chart data based on filtered invoices and selected period
  useEffect(() => {
    calculateChartData();
  }, [
    invoices,
    selectedPeriod,
    selectedYear,
    chartStartIndex,
    customStartDate,
    customEndDate,
  ]);

  const calculateChartData = () => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const filteredInvoices = getFilteredInvoices();

    // Determine which months to show based on selected period
    let monthsToShow = [];
    let monthRange = [];

    if (selectedPeriod === "1Month") {
      // Show current month and previous 3 months
      const currentMonth = new Date().getMonth();
      monthRange = [currentMonth - 3, currentMonth];
      monthsToShow = months.slice(
        Math.max(0, currentMonth - 3),
        currentMonth + 1
      );
    } else if (selectedPeriod === "3Months") {
      // Show current month and previous 2 months
      const currentMonth = new Date().getMonth();
      monthRange = [currentMonth - 2, currentMonth];
      monthsToShow = months.slice(
        Math.max(0, currentMonth - 2),
        currentMonth + 1
      );
    } else if (selectedPeriod === "1Year") {
      // Show all months of the selected year
      monthRange = [0, 11];
      monthsToShow = months;
    } else if (selectedPeriod === "Custom") {
      // For custom period, determine which months fall within the range
      if (customStartDate && customEndDate) {
        const startDate = new Date(customStartDate);
        const endDate = new Date(customEndDate);

        const startMonth = startDate.getMonth();
        const endMonth = endDate.getMonth();

        monthRange = [startMonth, endMonth];
        monthsToShow = months.slice(startMonth, endMonth + 1);
      } else {
        monthsToShow = months;
      }
    }

    const monthlyData = monthsToShow.map((month, index) => {
      const monthIndex = months.indexOf(month);
      const paidInvoices = filteredInvoices.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate.getMonth() === monthIndex && inv.status === "Paid";
      });

      const totalIncome =
        paidInvoices.reduce((sum, inv) => sum + inv.amount, 0) / 1000;
      return {
        month,
        income: totalIncome,
        paidCount: paidInvoices.length,
        monthIndex,
      };
    });

    // Calculate growth rates
    const dataWithGrowth = monthlyData.map((data, index) => {
      let growth = 0;
      if (index > 0) {
        const prevIncome = monthlyData[index - 1].income;
        growth =
          prevIncome > 0 ? ((data.income - prevIncome) / prevIncome) * 100 : 0;
      }
      return { ...data, growth: Math.min(Math.max(growth, -100), 100) };
    });

    setChartData(dataWithGrowth);
  };
  const handleChartNavigation = (direction) => {
    if (selectedPeriod === "1Month") {
      if (direction === "left" && chartStartIndex > 0) {
        setChartStartIndex(chartStartIndex - 1);
      } else if (direction === "right" && chartStartIndex < 8) {
        // 12 months - 4 visible = 8 max start index
        setChartStartIndex(chartStartIndex + 1);
      }
    }
  };

  // Custom tick formatter for left Y-axis (income)
  const formatIncomeAxis = (value) => `₹${value}k`;

  // Custom tick formatter for right Y-axis (growth)
  const formatGrowthAxis = (value) => `${value}%`;

  // Custom dot component for the line
  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    if (payload.income === 0) return null;
    return <circle cx={cx} cy={cy} r={4} fill="#DC2626" stroke="none" />;
  };

  const getStatusColor = (status) => {
    const colors = {
      "Update Status": "#8B5CF6",
      Unpaid: "#6B7280",
      Disputed: "#EF4444",
      Paid: "#10B981",
      "Partially Paid": "#F59E0B",
      Overdue: "#EF4444",
      Invoiced: "#F59E0B",
      Draft: "#6B7280",
    };
    return colors[status] || "#6B7280";
  };

  const formatCurrency = (amount) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  const calculateTotalEarnings = () => {
    const filteredInvoices = getFilteredInvoices();
    const paidInvoices = filteredInvoices.filter(
      (inv) => inv.status === "Paid"
    );
    return paidInvoices.reduce((sum, inv) => sum + inv.amount, 0);
  };

  const calculatePaymentAwaited = () => {
    const filteredInvoices = getFilteredInvoices();
    const awaitedStatuses = ["Invoiced", "Unpaid"];
    const awaitedInvoices = filteredInvoices.filter((inv) =>
      awaitedStatuses.includes(inv.status)
    );
    return awaitedInvoices.reduce((sum, inv) => sum + inv.amount, 0);
  };

  const calculateOverdueAmount = () => {
    const filteredInvoices = getFilteredInvoices();
    const overdueInvoices = filteredInvoices.filter(
      (inv) => inv.status === "Overdue"
    );
    return overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const newInvoice = {
        id: Date.now(),
        client: file.name.split(".")[0],
        amount: Math.floor(Math.random() * 500000) + 50000,
        date: new Date().toISOString().split("T")[0],
        status: "Update Status",
      };
      setInvoices([newInvoice, ...invoices]);
      setShowUploadModal(false);
      alert(`Invoice uploaded successfully: ${file.name}`);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? parseInt(value) || 0 : value,
    }));
  };

  const handleCreateInvoice = () => {
    if (!formData.client || !formData.amount) {
      alert("Please fill in all required fields");
      return;
    }

    const newInvoice = {
      id: Date.now(),
      client: formData.client,
      amount: formData.amount,
      date: formData.date,
      status: formData.status,
    };

    setInvoices([newInvoice, ...invoices]);
    setShowCreateModal(false);
    setFormData({
      client: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      status: "Update Status",
    });
    alert("New invoice created successfully!");
  };

  const handleEditInvoice = (invoice) => {
    setEditingInvoice({ ...invoice });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    setInvoices(
      invoices.map((inv) =>
        inv.id === editingInvoice.id ? editingInvoice : inv
      )
    );
    setShowEditModal(false);
    setEditingInvoice(null);
    alert("Invoice updated successfully!");
  };

  const handleDeleteInvoice = (invoiceId) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      setInvoices(invoices.filter((inv) => inv.id !== invoiceId));
      alert("Invoice deleted successfully!");
    }
  };

  const handleDownloadInvoice = (invoice) => {
    const content = `Invoice Details:
Client: ${invoice.client}
Amount: ${formatCurrency(invoice.amount)}
Date: ${invoice.date}
Status: ${invoice.status}
Generated on: ${new Date().toLocaleDateString()}`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice_${invoice.id}_${invoice.client.replace(
      /\s+/g,
      "_"
    )}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const updateStatus = (invoiceId, newStatus) => {
    setInvoices(
      invoices.map((inv) =>
        inv.id === invoiceId ? { ...inv, status: newStatus } : inv
      )
    );
  };

  const handleCustomDateSubmit = () => {
    if (customStartDate && customEndDate) {
      setSelectedPeriod("Custom");
      setShowCustomModal(false);
      alert(`Custom period set from ${customStartDate} to ${customEndDate}`);
    } else {
      alert("Please select both start and end dates");
    }
  };

  // Get filtered invoices for display
  const displayedInvoices = getFilteredInvoices();

  return (
    <div style={styles.container}>
      <div style={styles.phone}>
        {/* Header */}
        <div style={styles.header}>
          <ChevronLeft size={24} color="#666" />
          <span style={styles.headerTitle}>Dashboard</span>
          <div style={styles.profileIcon}>
            <span>👤</span>
          </div>
        </div>

        {/* Create New Invoice Card */}
        <div style={styles.createCard} onClick={() => setShowCreateModal(true)}>
          <div style={styles.createIconContainer}>
            <Plus size={24} color="#8B5CF6" />
          </div>
          <h3 style={styles.createTitle}>Create New Invoice</h3>
          <p style={styles.createSubtitle}>
            Start by creating and sending new invoice
          </p>
          <p style={styles.createSubtitle}>
            Or Upload an existing invoice and set payment reminder
          </p>
          <button
            style={styles.uploadButton}
            onClick={(e) => {
              e.stopPropagation();
              setShowUploadModal(true);
            }}
          >
            <Upload size={16} />
            Upload Invoice
          </button>
        </div>

        {/* Time Period Selector */}
        <div style={styles.timePeriodSection}>
          <span style={styles.sectionLabel}>Time Period</span>
          <span style={styles.dateRange}>
            {selectedPeriod === "Custom" && customStartDate && customEndDate
              ? `${customStartDate} - ${customEndDate}`
              : selectedPeriod === "1Month"
              ? "Last 1 Month"
              : selectedPeriod === "3Months"
              ? "Last 3 Months"
              : selectedPeriod === "1Year"
              ? "Last 1 Year"
              : "Select Period"}
          </span>
          <div style={styles.periodButtons}>
            {["1Month", "3Months", "1Year"].map((period) => (
              <button
                key={period}
                style={{
                  ...styles.periodButton,
                  ...(selectedPeriod === period
                    ? styles.selectedPeriodButton
                    : {}),
                }}
                onClick={() => {
                  setSelectedPeriod(period);
                  setChartStartIndex(0);
                }}
              >
                {period === "1Month"
                  ? "1 Month"
                  : period === "3Months"
                  ? "3 Months"
                  : "1 Year"}
                {period === "1Year" && (
                  <Star size={12} color="#8B5CF6" style={{ marginLeft: 4 }} />
                )}
              </button>
            ))}
          </div>
          <button
            style={{
              ...styles.customButton,
              ...(selectedPeriod === "Custom"
                ? styles.selectedPeriodButton
                : {}),
            }}
            onClick={() => setShowCustomModal(true)}
          >
            <span>📅</span> Custom
          </button>
        </div>

        {/* Total Earnings */}
        <div style={styles.totalEarnings}>
          <span style={styles.sectionLabel}>Total Earnings</span>
          <h2 style={styles.totalAmount}>
            {formatCurrency(calculateTotalEarnings())}
          </h2>
        </div>

        {/* Payment Status */}
        <div style={styles.paymentStatus}>
          <div style={styles.paymentItem}>
            <span style={styles.paymentLabel}>Payment Awaited</span>
            <span style={styles.paymentAmount}>
              {formatCurrency(calculatePaymentAwaited())}
            </span>
          </div>
          <div style={styles.paymentItem}>
            <span style={styles.paymentLabel}>Payment Overdue</span>
            <span style={styles.paymentAmount}>
              {formatCurrency(calculateOverdueAmount())}
            </span>
          </div>
        </div>

        {/* Income Trend Chart */}
        <div style={chartStyles.container}>
          <div style={chartStyles.header}>
            <div>
              <h2 style={chartStyles.title}>Income Trend</h2>
              <p style={chartStyles.subtitle}>
                Your monthly income and growth for the selected period
              </p>
            </div>
            <div style={chartStyles.yearSelector}>
              {[2024, 2025].map((year) => (
                <button
                  key={year}
                  style={{
                    ...chartStyles.yearButton,
                    ...(selectedYear === year ? chartStyles.selectedYear : {}),
                  }}
                  onClick={() => setSelectedYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          <div style={chartStyles.chartContainer}>
            {selectedPeriod === "1Month" && chartStartIndex > 0 && (
              <div
                style={{ ...chartStyles.navigation, ...chartStyles.leftNav }}
                onClick={() => handleChartNavigation("left")}
              >
                <ChevronLeft size={20} color="#666" />
              </div>
            )}

            {selectedPeriod === "1Month" && chartStartIndex < 8 && (
              <div
                style={{ ...chartStyles.navigation, ...chartStyles.rightNav }}
                onClick={() => handleChartNavigation("right")}
              >
                <ChevronRight size={20} color="#666" />
              </div>
            )}

            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 20, right: 40, bottom: 20, left: 40 }}
              >
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#666" }}
                />
                <YAxis
                  yAxisId="income"
                  orientation="left"
                  domain={[0, "dataMax + 2"]}
                  tickFormatter={formatIncomeAxis}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#999" }}
                />
                <YAxis
                  yAxisId="growth"
                  orientation="right"
                  domain={[-100, 100]}
                  tickFormatter={formatGrowthAxis}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#999" }}
                />
                <Bar
                  yAxisId="income"
                  dataKey="income"
                  fill="#8B5CF6"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
                <Line
                  yAxisId="growth"
                  type="monotone"
                  dataKey="growth"
                  stroke="#DC2626"
                  strokeWidth={2.5}
                  dot={<CustomDot />}
                  connectNulls={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div style={chartStyles.legend}>
            <div style={chartStyles.legendItem}>
              <div style={chartStyles.legendBar}></div>
              <span style={chartStyles.legendText}>Income</span>
            </div>
            <div style={chartStyles.legendItem}>
              <div style={chartStyles.legendLine}></div>
              <span style={chartStyles.legendText}>MoM Growth</span>
            </div>
          </div>
        </div>

        {/* Your Invoices */}
        <div style={styles.invoicesSection}>
          <div
            style={styles.invoicesHeader}
            onClick={() => setInvoicesCollapsed(!invoicesCollapsed)}
          >
            <span style={styles.sectionLabel}>
              Your Invoices ({displayedInvoices.length})
            </span>
            {invoicesCollapsed ? (
              <ChevronDown size={16} color="#666" />
            ) : (
              <ChevronUp size={16} color="#666" />
            )}
          </div>

          {!invoicesCollapsed && (
            <div style={styles.invoicesList}>
              {displayedInvoices.map((invoice) => (
                <div key={invoice.id} style={styles.invoiceItem}>
                  <div style={styles.invoiceLeft}>
                    <span style={styles.clientName}>{invoice.client}</span>
                    <span style={styles.invoiceAmount}>
                      {formatCurrency(invoice.amount)}
                    </span>
                    <span style={styles.invoiceDate}>Due: {invoice.date}</span>
                  </div>
                  <div style={styles.invoiceRight}>
                    {invoice.status === "Update Status" ? (
                      <select
                        style={styles.statusSelect}
                        value={invoice.status}
                        onChange={(e) =>
                          updateStatus(invoice.id, e.target.value)
                        }
                      >
                        <option value="Update Status">Update Status</option>
                        <option value="Paid">Paid</option>
                        <option value="Unpaid">Unpaid</option>
                        <option value="Overdue">Overdue</option>
                        <option value="Disputed">Disputed</option>
                        <option value="Partially Paid">Partially Paid</option>
                        <option value="Invoiced">Invoiced</option>
                        <option value="Draft">Draft</option>
                      </select>
                    ) : (
                      <div
                        style={{
                          ...styles.statusBadge,
                          backgroundColor: getStatusColor(invoice.status),
                        }}
                      >
                        <span style={styles.statusText}>{invoice.status}</span>
                      </div>
                    )}
                    <Download
                      size={16}
                      color="#666"
                      style={{ marginLeft: 8, cursor: "pointer" }}
                      onClick={() => handleDownloadInvoice(invoice)}
                    />
                    {(invoice.status === "Overdue" ||
                      invoice.status === "Invoiced") && (
                      <Bell size={16} color="#666" style={{ marginLeft: 8 }} />
                    )}
                    <Edit
                      size={16}
                      color="#666"
                      style={{ marginLeft: 8, cursor: "pointer" }}
                      onClick={() => handleEditInvoice(invoice)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <div style={styles.footerBrand}>
            <span style={styles.brandName}>Sparks Nomy</span>
            <span style={styles.brandTagline}>
              Powered by invoice • Experience
            </span>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={styles.modal} onClick={() => setShowUploadModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Upload Invoice</h3>
              <X
                size={20}
                color="#666"
                onClick={() => setShowUploadModal(false)}
                style={{ cursor: "pointer" }}
              />
            </div>
            <p style={styles.modalText}>Select an invoice file to upload</p>
            <input
              type="file"
              accept=".pdf,.jpg,.png,.txt"
              onChange={handleFileUpload}
              style={styles.fileInput}
            />
            <div style={styles.modalButtons}>
              <button
                style={styles.modalButton}
                onClick={() => setShowUploadModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Invoice Modal */}
      {showCreateModal && (
        <div style={styles.modal} onClick={() => setShowCreateModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Create New Invoice</h3>
              <X
                size={20}
                color="#666"
                onClick={() => setShowCreateModal(false)}
                style={{ cursor: "pointer" }}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Client Name *</label>
              <input
                type="text"
                name="client"
                value={formData.client}
                onChange={handleFormChange}
                style={styles.formInput}
                placeholder="Enter client name"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Amount (₹) *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleFormChange}
                style={styles.formInput}
                placeholder="Enter amount"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleFormChange}
                style={styles.formInput}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleFormChange}
                style={styles.formInput}
              >
                <option value="Draft">Draft</option>
                <option value="Invoiced">Invoiced</option>
                <option value="Paid">Paid</option>
                <option value="Unpaid">Unpaid</option>
                <option value="Overdue">Overdue</option>
                <option value="Disputed">Disputed</option>
                <option value="Partially Paid">Partially Paid</option>
              </select>
            </div>

            <div style={styles.modalButtons}>
              <button
                style={styles.modalButton}
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
              <button
                style={styles.primaryButton}
                onClick={handleCreateInvoice}
              >
                Create Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingInvoice && (
        <div style={styles.modal} onClick={() => setShowEditModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Edit Invoice</h3>
              <X
                size={20}
                color="#666"
                onClick={() => setShowEditModal(false)}
                style={{ cursor: "pointer" }}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Client Name:</label>
              <input
                type="text"
                value={editingInvoice.client}
                onChange={(e) =>
                  setEditingInvoice({
                    ...editingInvoice,
                    client: e.target.value,
                  })
                }
                style={styles.formInput}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Amount:</label>
              <input
                type="number"
                value={editingInvoice.amount}
                onChange={(e) =>
                  setEditingInvoice({
                    ...editingInvoice,
                    amount: parseInt(e.target.value) || 0,
                  })
                }
                style={styles.formInput}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Date:</label>
              <input
                type="date"
                value={editingInvoice.date}
                onChange={(e) =>
                  setEditingInvoice({ ...editingInvoice, date: e.target.value })
                }
                style={styles.formInput}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Status:</label>
              <select
                value={editingInvoice.status}
                onChange={(e) =>
                  setEditingInvoice({
                    ...editingInvoice,
                    status: e.target.value,
                  })
                }
                style={styles.formInput}
              >
                <option value="Draft">Draft</option>
                <option value="Invoiced">Invoiced</option>
                <option value="Paid">Paid</option>
                <option value="Unpaid">Unpaid</option>
                <option value="Overdue">Overdue</option>
                <option value="Disputed">Disputed</option>
                <option value="Partially Paid">Partially Paid</option>
              </select>
            </div>
            <div style={styles.modalButtons}>
              <button
                style={styles.modalButton}
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button
                style={styles.deleteButton}
                onClick={() => {
                  handleDeleteInvoice(editingInvoice.id);
                  setShowEditModal(false);
                }}
              >
                Delete
              </button>
              <button style={styles.primaryButton} onClick={handleSaveEdit}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Date Modal */}
      {showCustomModal && (
        <div style={styles.modal} onClick={() => setShowCustomModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Select Custom Period</h3>
              <X
                size={20}
                color="#666"
                onClick={() => setShowCustomModal(false)}
                style={{ cursor: "pointer" }}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Start Date:</label>
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                style={styles.formInput}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>End Date:</label>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                style={styles.formInput}
              />
            </div>
            <div style={styles.modalButtons}>
              <button
                style={styles.modalButton}
                onClick={() => setShowCustomModal(false)}
              >
                Cancel
              </button>
              <button
                style={styles.primaryButton}
                onClick={handleCustomDateSubmit}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
// Chart styles matching the example
const chartStyles = {
  container: {
    backgroundColor: "#f8f9fa",
    borderRadius: "16px",
    padding: "20px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    margin: "20px 0",
  },
  header: {
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
    margin: "0 0 8px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    margin: "0",
    fontWeight: "400",
  },
  chartContainer: {
    height: "300px",
    marginBottom: "20px",
    position: "relative",
  },
  legend: {
    display: "flex",
    gap: "20px",
    fontSize: "14px",
    justifyContent: "flex-start",
    paddingLeft: "40px",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  legendBar: {
    width: "14px",
    height: "14px",
    backgroundColor: "#8B5CF6",
    borderRadius: "2px",
  },
  legendLine: {
    width: "14px",
    height: "2px",
    backgroundColor: "#DC2626",
    borderRadius: "1px",
  },
  legendText: {
    color: "#666",
    fontWeight: "400",
  },
  navigation: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    backgroundColor: "white",
    borderRadius: "50%",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    cursor: "pointer",
    zIndex: 10,
  },
  leftNav: {
    left: "10px",
  },
  rightNav: {
    right: "10px",
  },
  yearSelector: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "10px",
  },
  yearButton: {
    padding: "4px 8px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    backgroundColor: "white",
    cursor: "pointer",
  },
  selectedYear: {
    backgroundColor: "#8B5CF6",
    color: "white",
    borderColor: "#8B5CF6",
  },
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "20px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  phone: {
    width: "100%",
    maxWidth: "450px",
    backgroundColor: "white",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid #f0f0f0",
  },
  headerTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#000",
  },
  profileIcon: {
    width: "32px",
    height: "32px",
    borderRadius: "16px",
    backgroundColor: "#8B5CF6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
  },
  createCard: {
    margin: "16px 20px",
    padding: "24px",
    backgroundColor: "#f8f9ff",
    borderRadius: "12px",
    textAlign: "center",
    border: "2px dashed #e0e7ff",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  createIconContainer: {
    width: "48px",
    height: "48px",
    borderRadius: "24px",
    backgroundColor: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
    border: "2px solid #8B5CF6",
  },
  createTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#8B5CF6",
    margin: "0 0 8px 0",
  },
  createSubtitle: {
    fontSize: "14px",
    color: "#666",
    margin: "0 0 4px 0",
  },
  uploadButton: {
    marginTop: "16px",
    padding: "8px 16px",
    backgroundColor: "#8B5CF6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    justifyContent: "center",
    margin: "16px auto 0",
    fontSize: "14px",
    fontWeight: "500",
  },
  timePeriodSection: {
    padding: "0 20px",
    marginBottom: "24px",
  },
  sectionLabel: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#666",
    display: "block",
    marginBottom: "8px",
  },
  dateRange: {
    fontSize: "12px",
    color: "#999",
    display: "block",
    marginBottom: "12px",
  },
  periodButtons: {
    display: "flex",
    gap: "8px",
    marginBottom: "12px",
  },
  periodButton: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "1px solid #e0e0e0",
    backgroundColor: "white",
    fontSize: "14px",
    color: "#666",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  selectedPeriodButton: {
    backgroundColor: "#8B5CF6",
    color: "white",
    borderColor: "#8B5CF6",
  },
  customButton: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    backgroundColor: "white",
    fontSize: "14px",
    color: "#666",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    width: "fit-content",
  },
  totalEarnings: {
    padding: "0 20px",
    marginBottom: "24px",
  },
  totalAmount: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#000",
    margin: "4px 0 0 0",
  },
  paymentStatus: {
    display: "flex",
    justifyContent: "space-between",
    padding: "0 20px",
    marginBottom: "32px",
  },
  paymentItem: {
    display: "flex",
    flexDirection: "column",
  },
  paymentLabel: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "4px",
  },
  paymentAmount: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#000",
  },
  invoicesSection: {
    padding: "0 20px",
    marginBottom: "24px",
  },
  invoicesHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    cursor: "pointer",
  },
  invoicesList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  invoiceItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  invoiceLeft: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  clientName: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#000",
  },
  invoiceAmount: {
    fontSize: "14px",
    color: "#666",
  },
  invoiceDate: {
    fontSize: "12px",
    color: "#999",
  },
  invoiceRight: {
    display: "flex",
    alignItems: "center",
  },
  statusBadge: {
    padding: "4px 12px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  statusText: {
    fontSize: "12px",
    fontWeight: "500",
    color: "white",
  },
  statusSelect: {
    padding: "4px 8px",
    borderRadius: "12px",
    border: "1px solid #8B5CF6",
    backgroundColor: "#8B5CF6",
    color: "white",
    fontSize: "12px",
    fontWeight: "500",
  },
  footer: {
    padding: "24px 20px",
    textAlign: "center",
    borderTop: "1px solid #f0f0f0",
  },
  footerBrand: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
  },
  brandName: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#8B5CF6",
  },
  brandTagline: {
    fontSize: "12px",
    color: "#999",
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    margin: "20px",
    maxWidth: "400px",
    width: "100%",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  modalTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#000",
    margin: 0,
  },
  modalText: {
    fontSize: "14px",
    color: "#666",
    margin: "0 0 16px 0",
  },
  fileInput: {
    width: "100%",
    padding: "8px",
    border: "2px dashed #8B5CF6",
    borderRadius: "8px",
    marginBottom: "16px",
  },
  modalButtons: {
    display: "flex",
    gap: "12px",
    justifyContent: "flex-end",
  },
  modalButton: {
    padding: "8px 16px",
    border: "1px solid #e0e0e0",
    backgroundColor: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  primaryButton: {
    padding: "8px 16px",
    backgroundColor: "#8B5CF6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  deleteButton: {
    padding: "8px 16px",
    backgroundColor: "#EF4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  formGroup: {
    marginBottom: "16px",
  },
  formLabel: {
    display: "block",
    fontSize: "14px",
    fontWeight: "500",
    color: "#333",
    marginBottom: "4px",
  },
  formInput: {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  chartNavigation: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    backgroundColor: "white",
    borderRadius: "50%",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    cursor: "pointer",
    zIndex: 10,
  },
  leftNav: {
    left: "10px",
  },
  rightNav: {
    right: "10px",
  },
  yearSelector: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "10px",
  },
  yearButton: {
    padding: "4px 8px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    backgroundColor: "white",
    cursor: "pointer",
  },
  selectedYear: {
    backgroundColor: "#8B5CF6",
    color: "white",
    borderColor: "#8B5CF6",
  },
};

export default InvoiceDashboard;

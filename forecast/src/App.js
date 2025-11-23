import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ total: 0, reorderCount: 0, value: 0 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const cubeDatabase = [
    // --- 3x3 FLAGSHIPS ---
    { name: "GAN 14 MagLev UV", type: "3x3 Flagship" },
    { name: "MoYu Weilong WRM V9 Ball-Core", type: "3x3 Flagship" },
    { name: "X-Man Tornado V3 Pioneer", type: "3x3 Flagship" },
    { name: "GAN 13 MagLev", type: "3x3 Flagship" },
    { name: "MoYu Super Weilong", type: "3x3 Flagship" },
    { name: "Dayan GuHong Pro M", type: "3x3 Flagship" },
    { name: "GAN 12 MagLev", type: "3x3 Flagship" },
    { name: "MoreTry Tianma X3", type: "3x3 Flagship" },
    { name: "MSC Cube (Limited)", type: "3x3 Flagship" },
    { name: "GAN 11 M Pro", type: "3x3 Flagship" },

    // --- 3x3 BUDGET/MID-RANGE ---
    { name: "MoYu RS3M V5 Ball-Core", type: "3x3 Budget" },
    { name: "QiYi M Pro Ball-Core", type: "3x3 Budget" },
    { name: "MoYu RS3M 2020", type: "3x3 Budget" },
    { name: "YJ MGC Evo", type: "3x3 Mid-Range" },
    { name: "QiYi Warrior S", type: "3x3 Beginner" },
    { name: "MoYu Meilong 3M", type: "3x3 Budget" },
    { name: "Yuxin Little Magic V2", type: "3x3 Budget" },
    { name: "Monster Go 3x3 EDU", type: "3x3 Beginner" },
    { name: "DianSheng Solar S3M", type: "3x3 Budget" },
    { name: "Rubik's Connected X", type: "Smart Cube" },
    { name: "GAN i3 Smart Cube", type: "Smart Cube" },
    { name: "MoYu AI Smart Cube", type: "Smart Cube" },
    { name: "QiYi Sail W", type: "3x3 Beginner" },
    { name: "Dayan TengYun V2", type: "3x3 Quiet" },
    { name: "Valk 3 Elite M", type: "3x3 Classic" },

    // --- 2x2 ---
    { name: "GAN 251 M Pro", type: "2x2 Flagship" },
    { name: "YJ MGC 2x2", type: "2x2 Mid-Range" },
    { name: "MoYu RS2M Evolution", type: "2x2 Budget" },
    { name: "QiYi MS 2x2", type: "2x2 Budget" },
    { name: "Valk 2 M", type: "2x2 Flagship" },
    { name: "Dayan TengYun 2x2", type: "2x2 Quiet" },
    { name: "GAN 249 V2", type: "2x2 Classic" },
    { name: "Yuxin Little Magic 2x2", type: "2x2 Budget" },
    { name: "X-Man Flare 2x2", type: "2x2 Flagship" },

    // --- 4x4 ---
    { name: "YJ MGC 4x4", type: "4x4 Flagship" },
    { name: "MoYu AoSu WRM", type: "4x4 Flagship" },
    { name: "X-Man Ambition 4x4", type: "4x4 Flagship" },
    { name: "QiYi MP 4x4", type: "4x4 Mid-Range" },
    { name: "MoYu Meilong 4M", type: "4x4 Budget" },
    { name: "GAN 460 M", type: "4x4 Flagship" },
    { name: "Yuxin Little Magic 4x4", type: "4x4 Budget" },
    { name: "Valk 4 M", type: "4x4 Classic" },

    // --- 5x5 ---
    { name: "YJ MGC 5x5", type: "5x5 Flagship" },
    { name: "MoYu AoChuang WRM", type: "5x5 Flagship" },
    { name: "Valk 5 M", type: "5x5 Flagship" },
    { name: "QiYi MS 5x5", type: "5x5 Budget" },
    { name: "MoYu Meilong 5M", type: "5x5 Budget" },
    { name: "X-Man Spark 7x7", type: "Big Cube" },
    { name: "YJ MGC 6x6", type: "6x6 Flagship" },
    { name: "YJ MGC 7x7", type: "7x7 Flagship" },
    { name: "MoYu Meilong 6x6", type: "6x6 Budget" },
    { name: "MoYu Meilong 7x7", type: "7x7 Budget" },
    { name: "DianSheng Galaxy 8x8 M", type: "Big Cube" },
    { name: "DianSheng Galaxy 9x9 M", type: "Big Cube" },

    // --- WCA PUZZLES (Non-Cubic) ---
    { name: "GAN Pyraminx M", type: "Pyraminx" },
    { name: "MoYu Weilong Pyraminx", type: "Pyraminx" },
    { name: "YJ MGC Square-1", type: "Square-1" },
    { name: "X-Man Volt V2 Sq-1", type: "Square-1" },
    { name: "GAN Skewb M Enhanced", type: "Skewb" },
    { name: "MoYu RS Skewb", type: "Skewb" },
    { name: "X-Man Wingy Skewb", type: "Skewb" },
    { name: "YJ MGC Megaminx", type: "Megaminx" },
    { name: "Dayan Megaminx Pro", type: "Megaminx" },
    { name: "GAN Megaminx", type: "Megaminx" },
    { name: "QiYi Clock M", type: "Clock" },
    { name: "SengSo Clock M", type: "Clock" },

    // --- LUBRICANTS ---
    { name: "DNM-37 (10ml)", type: "Lube - Speed" },
    { name: "Silk (10ml)", type: "Lube - Plush" },
    { name: "Mystic (10ml)", type: "Lube - Plant" },
    { name: "Weight 5 (10cc)", type: "Lube - Heavy" },
    { name: "Angstrom Gravitas", type: "Lube - Control" },
    { name: "Angstrom Dignitas", type: "Lube - Speed" },
    { name: "GAN Lube I (Maintenance)", type: "Lube - Light" },
    { name: "GAN Lube II (Speed)", type: "Lube - Speed" },
    { name: "GAN Lube III (Stabilize)", type: "Lube - Heavy" },
    { name: "MoYu Lube V1", type: "Lube - Standard" },
    { name: "MoYu Lube V2", type: "Lube - Milky" },
    { name: "Lunar (10ml)", type: "Lube - Speed" },
    { name: "Martian (10ml)", type: "Lube - Balanced" },
    { name: "Galaxy (10ml)", type: "Lube - Control" },
    { name: "Nebula (10ml)", type: "Lube - Heavy" },
    { name: "Stardust (3ml)", type: "Lube - Dry" },

    // --- ACCESSORIES ---
    { name: "SpeedStacks G5 Timer", type: "Timer" },
    { name: "GAN Smart Timer", type: "Timer" },
    { name: "QiYi Timer", type: "Timer" },
    { name: "MoYu Mat (Robot)", type: "Mat" },
    { name: "QiYi Mat (Galaxy)", type: "Mat" },
    { name: "GAN Mat (Blue)", type: "Mat" },
    { name: "SpeedStacks G5 Mat", type: "Mat" },
    { name: "Cube Bag (Fleece)", type: "Storage" },
    { name: "GAN Box v3", type: "Storage" },
    { name: "M-Box Storage Case", type: "Storage" },
    { name: "MoYu Screwdriver", type: "Tool" },
    { name: "Magnet Adjustment Tool", type: "Tool" },
    { name: "CFOP Algorithm Card", type: "Guide" },
    { name: "Display Stand (Tripod)", type: "Display" },

    // --- SHAPE MODS & EXOTIC ---
    { name: "MoYu Meilong Mirror Blocks", type: "Shape Mod" },
    { name: "GAN Mirror M", type: "Shape Mod" },
    { name: "QiYi Gear Cube", type: "Shape Mod" },
    { name: "YJ Fisher Cube", type: "Shape Mod" },
    { name: "SengSo Mastermorphix", type: "Shape Mod" },
    { name: "LanLan 2x2 Megaminx", type: "Exotic" },
    { name: "QiYi Ivy Cube", type: "Shape Mod" },
    { name: "Redi Cube", type: "Non-WCA" },
  ];

  const generateData = () => {
    setIsAnalyzing(true);

    setTimeout(() => {
      const tempProducts = [];
      let reorderNeededCount = 0;
      let totalValue = 0;

      for (let i = 0; i < 100; i++) {
        const dbIndex = i % cubeDatabase.length;
        const productInfo = cubeDatabase[dbIndex];

        const currentInventory = Math.floor(Math.random() * 150);
        const avgSalesPerWeek = Math.floor(Math.random() * 40) + 2;
        const leadTimeDays = Math.floor(Math.random() * 20) + 5;

        const salesPerDay = avgSalesPerWeek / 7;
        const daysOfSupply =
          currentInventory > 0
            ? (currentInventory / salesPerDay).toFixed(1)
            : 0;

        const safetyStock = Math.ceil(salesPerDay * leadTimeDays);
        const shouldReorder = currentInventory <= safetyStock;

        if (shouldReorder) reorderNeededCount++;
        totalValue += currentInventory;

        tempProducts.push({
          id: i + 1,
          name: productInfo.name,
          category: productInfo.type,
          inventory: currentInventory,
          avgSales: avgSalesPerWeek,
          leadTime: leadTimeDays,
          daysOfSupply: daysOfSupply,
          safetyStock: safetyStock,
          status: shouldReorder ? "Reorder" : "Healthy",
        });
      }

      setProducts(tempProducts);
      setStats({
        total: tempProducts.length,
        reorderCount: reorderNeededCount,
        value: totalValue,
      });
      setIsAnalyzing(false);
    }, 800);
  };

  useEffect(() => {
    generateData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dashboard-container">
      {/* HEADER */}
      <header className="top-bar">
        <div className="logo-section">
          <div className="cube-icon">
            <div className="face f-up"></div>
            <div className="face f-right"></div>
            <div className="face f-front"></div>
          </div>
          <div>
            <h1>SpeedCube Analytics</h1>
            <p className="subtitle">Inventory Forecast & Supply Chain</p>
          </div>
        </div>

        <button
          className={`analyze-btn ${isAnalyzing ? "pulsing" : ""}`}
          onClick={generateData}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? "Processing..." : "↻ Regenerate Data"}
        </button>
      </header>

      {/* CARDS */}
      <div className="stats-row">
        <div className="stat-card">
          <h3>Total Products</h3>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <h3>Total Units on Hand</h3>
          <div className="stat-value blue-text">
            {stats.value.toLocaleString()}
          </div>
        </div>
        <div
          className={`stat-card ${
            stats.reorderCount > 0 ? "alert-active" : ""
          }`}
        >
          <h3>Restock Alerts</h3>
          <div className="stat-value red-text">
            {stats.reorderCount} <span className="stat-sub">critical</span>
          </div>
        </div>
      </div>

      {/* TABLE WRAPPER - SCROLLABLE */}
      <div className="table-wrapper">
        <div className="table-scroll-container">
          <table className="cube-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Inventory Level</th>
                <th>Avg Sales/Wk</th>
                <th>Lead Time</th>
                <th>Days of Supply</th>
                <th>Safety Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody style={{ opacity: isAnalyzing ? 0.4 : 1 }}>
              {products.map((item) => (
                <tr
                  key={item.id}
                  className={
                    item.status === "Reorder" ? "row-critical" : "row-normal"
                  }
                >
                  <td className="name-cell">
                    {item.name}
                    <span className="sku-id">#{item.id + 1000}</span>
                  </td>
                  <td>
                    <span className="category-tag">{item.category}</span>
                  </td>

                  <td className="stock-cell">
                    <div className="stock-bar-wrapper">
                      <div className="stock-bar-bg">
                        <div
                          className="stock-bar-fill"
                          style={{
                            width: `${Math.min(item.inventory, 100)}%`,
                            backgroundColor:
                              item.inventory < item.safetyStock
                                ? "#ff595e"
                                : "#8ac926",
                          }}
                        ></div>
                      </div>
                      <span style={{ fontWeight: 500 }}>{item.inventory}</span>
                    </div>
                  </td>

                  <td>{item.avgSales}</td>
                  <td>{item.leadTime} days</td>
                  <td
                    style={{
                      fontWeight: "bold",
                      color: item.daysOfSupply < 10 ? "#d63031" : "#2d3436",
                    }}
                  >
                    {item.daysOfSupply}
                  </td>
                  <td>{item.safetyStock} units</td>

                  <td>
                    <span
                      className={`status-badge ${
                        item.status === "Reorder" ? "badge-crit" : "badge-ok"
                      }`}
                    >
                      {item.status === "Reorder" ? "⚠ REORDER" : "STOCK GOOD"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;

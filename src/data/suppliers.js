// DEMONSTRATION DATA ONLY: fictional businesses; stock, prices and verification are not real.
const row = (id, name, area, distance, product, stock, moq, price, rating, verified, days) =>
  ({ id, name, area, distance, product, stock, moq, price, rating, verified, days })
export const PRODUCTS = ['Office Chairs', 'Desks', 'Storage Cabinets', 'Office Tables']
export const suppliers = [
  row('s1', 'Peenya Seating Co.', 'Peenya', 14, 'Office Chairs', 300, 50, 2400, 4.5, true, 4),
  row('s2', 'Bommasandra Furnishings', 'Bommasandra', 19, 'Office Chairs', 400, 100, 2350, 4.2, true, 5),
  row('s3', 'Indiranagar Office Supply', 'Indiranagar', 6, 'Office Chairs', 300, 25, 2500, 4.8, true, 2),
  row('s4', 'Whitefield Wholesale Hub', 'Whitefield', 17, 'Office Chairs', 600, 200, 2450, 4.1, false, 6),
  row('s5', 'Hosur Road Traders', 'Electronic City', 24, 'Office Chairs', 800, 100, 2300, 3.9, false, 7),
  row('s6', 'Rajajinagar Woodworks', 'Rajajinagar', 8, 'Desks', 250, 20, 4200, 4.6, true, 5),
  row('s7', 'Yeshwanthpur Depot', 'Yeshwanthpur', 11, 'Desks', 400, 50, 3950, 4.0, true, 6),
  row('s8', 'Jayanagar Interiors Mart', 'Jayanagar', 7, 'Storage Cabinets', 180, 10, 6100, 4.7, true, 3),
  row('s9', 'KR Puram Steel Storage', 'KR Puram', 15, 'Storage Cabinets', 350, 40, 5600, 4.3, false, 6),
  row('s10', 'Hebbal Table Works', 'Hebbal', 12, 'Office Tables', 220, 20, 5200, 4.4, true, 4),
  row('s11', 'Mysore Road Furniture', 'Kengeri', 18, 'Office Tables', 300, 50, 4800, 4.0, true, 7),
]

// Starting list of users. This is demo data: when you add, edit or delete
// users in the app, the changes are saved in the browser (localStorage), not here.
const users = [
  { id: 1, name: 'Rahim Uddin', email: 'rahim.uddin@example.com', role: 'Admin', status: 'Active', joined: '2025-12-02' },
  { id: 2, name: 'Nusrat Jahan', email: 'nusrat.jahan@example.com', role: 'Manager', status: 'Active', joined: '2026-01-14' },
  { id: 3, name: 'Tanvir Hasan', email: 'tanvir.hasan@example.com', role: 'Customer', status: 'Active', joined: '2026-02-03' },
  { id: 4, name: 'Farzana Akter', email: 'farzana.akter@example.com', role: 'Customer', status: 'Inactive', joined: '2026-02-21' },
  { id: 5, name: 'Arif Hossain', email: 'arif.hossain@example.com', role: 'Customer', status: 'Active', joined: '2026-03-09' },
  { id: 6, name: 'Sadia Islam', email: 'sadia.islam@example.com', role: 'Manager', status: 'Active', joined: '2026-04-17' },
  { id: 7, name: 'Mahmudul Karim', email: 'mahmudul.karim@example.com', role: 'Customer', status: 'Active', joined: '2026-05-25' },
  { id: 8, name: 'Tasnim Rahman', email: 'tasnim.rahman@example.com', role: 'Customer', status: 'Inactive', joined: '2026-06-30' },
  { id: 9, name: 'Imran Chowdhury', email: 'imran.chowdhury@example.com', role: 'Customer', status: 'Active', joined: '2026-08-08' },
  { id: 10, name: 'Mim Sultana', email: 'mim.sultana@example.com', role: 'Customer', status: 'Active', joined: '2026-09-19' },
  { id: 11, name: 'Shakil Ahmed', email: 'shakil.ahmed@example.com', role: 'Admin', status: 'Active', joined: '2026-10-05' },
  { id: 12, name: 'Raisa Kabir', email: 'raisa.kabir@example.com', role: 'Customer', status: 'Active', joined: '2026-11-11' },
]

// The choices for a user's role and status (used in filters and forms)
export const userRoles = ['Admin', 'Manager', 'Customer']
export const userStatuses = ['Active', 'Inactive']

export default users
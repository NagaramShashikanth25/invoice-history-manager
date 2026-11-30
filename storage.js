"use strict";
const STORAGE_KEY = "invoiceflow_invoices_v1";
class InvoiceStore {
  static load() {
    try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(data) ? data : null; }
    catch (error) { console.error("Could not read saved invoices:", error); return null; }
  }
  static save(invoices) { localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices)); }
  static samples() {
    const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return localDate(d); };
    const daysAhead = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return localDate(d); };
    return [
      {id:"INV-1001",customer:"Rahul Sharma",email:"rahul@example.com",date:daysAgo(3),dueDate:daysAhead(12),country:"India",currency:"INR",items:[{description:"Website design",quantity:1,price:12500}],taxRate:18,notes:"Thank you for your business!",status:"Paid"},
      {id:"INV-1002",customer:"Priya Mehta",email:"priya@example.com",date:daysAgo(7),dueDate:daysAhead(7),country:"India",currency:"INR",items:[{description:"Logo design",quantity:2,price:3500}],taxRate:0,notes:"",status:"Pending"},
      {id:"INV-1003",customer:"Arjun Patel",email:"arjun@example.com",date:daysAgo(30),dueDate:daysAgo(12),country:"India",currency:"INR",items:[{description:"SEO consultation",quantity:3,price:2500}],taxRate:18,notes:"",status:"Pending"},
      {id:"INV-1004",customer:"Sneha Reddy",email:"sneha@example.com",date:daysAgo(1),dueDate:daysAhead(15),country:"India",currency:"INR",items:[{description:"Social media graphics",quantity:5,price:1200}],taxRate:0,notes:"",status:"Paid"},
      {id:"INV-1005",customer:"Amit Verma",email:"amit@example.com",date:daysAgo(2),dueDate:daysAhead(20),country:"India",currency:"INR",items:[{description:"Landing page development",quantity:1,price:18000}],taxRate:18,notes:"",status:"Pending"}
    ];
  }
}
function localDate(d = new Date()) { const year=d.getFullYear(), month=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0");return `${year}-${month}-${day}`; }

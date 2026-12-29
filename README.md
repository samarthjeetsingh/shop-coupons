# Shop Coupon System

A QR-based coupon system that helps local businesses bring offline customers back. First built for my own ladies wear shop.

**Live demo:** https://samarthjeetsingh.github.io/shop-coupons/

## The problem
Most of my customers shop offline, and I had no simple way to invite them back.

## How it works
1. The customer scans a QR code at the counter.
2. They enter their name and phone number, and agree to receive offers.
3. They instantly get a unique coupon code, valid for 7 days.
4. On their next visit, I check the code on a private page and mark it as used.

## Features
- One coupon per phone number
- Automatic expiry date
- Owner login to check and redeem coupons
- Row Level Security, so the public can sign up but cannot read customer data

## Built with
HTML, CSS, JavaScript, Supabase (database and login), GitHub Pages

## What I want to improve
- Stronger protection against fake sign-ups
- A dashboard showing how many customers return

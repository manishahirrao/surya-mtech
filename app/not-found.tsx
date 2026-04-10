'use client';

import Link from 'next/link';
import { Home, Search, Phone, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center">
          {/* 404 Illustration */}
          <div className="mb-8">
            <div className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-600">
              404
            </div>
            <div className="text-6xl mt-4">☀️</div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>

          {/* Message */}
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Oops! The page you're looking for seems to have gone off the grid. 
            Don't worry, we'll help you find your way back to solar solutions.
          </p>

          {/* Quick Links */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Where would you like to go?
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                href="/"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all group"
              >
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <Home className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Home</div>
                  <div className="text-sm text-gray-600">Back to homepage</div>
                </div>
              </Link>

              <Link
                href="/services"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <Search className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Services</div>
                  <div className="text-sm text-gray-600">Explore our services</div>
                </div>
              </Link>

              <Link
                href="/portfolio"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all group"
              >
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <span className="text-xl">📁</span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Portfolio</div>
                  <div className="text-sm text-gray-600">View our projects</div>
                </div>
              </Link>

              <Link
                href="/contact"
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all group"
              >
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                  <Phone className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Contact</div>
                  <div className="text-sm text-gray-600">Get in touch</div>
                </div>
              </Link>
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>

          {/* Help Text */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              If you believe this is an error, please{' '}
              <Link href="/contact" className="text-orange-600 hover:text-orange-700 font-semibold">
                contact us
              </Link>
              {' '}and let us know.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

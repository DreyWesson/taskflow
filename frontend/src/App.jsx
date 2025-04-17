import React, { Suspense } from 'react';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import AccessibilityFeatures from './components/AccessibilityFeatures';
import LoadingSpinner from './components/common/LoadingSpinner';


function App() {
  return (
    <div className="app">
        <AccessibilityFeatures>
          <Header />
          <main className="main-content">
            <ErrorBoundary>
              <Suspense fallback={<LoadingSpinner message="Loading task board..." />}>
                <TaskBoard />
              </Suspense>
            </ErrorBoundary>
          </main>
          <footer className="footer">
            <p>&copy; 2025 TaskFlow - A Modern Task Management Solution</p>
          </footer>
        </AccessibilityFeatures>
    </div>
  );
}

export default App;
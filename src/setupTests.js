import '@testing-library/jest-dom';

class IntersectionObserverMock {
  observe(element) {
    this.callback([{ isIntersecting: true, target: element }], this);
  }

  constructor(callback) {
    this.callback = callback;
  }

  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

global.IntersectionObserver = IntersectionObserverMock;

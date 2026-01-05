import { render, screen } from '@testing-library/react';
import AppLayout from './AppLayout';

describe('AppLayout', () => {
  test('renders sidebar and content area', () => {
    const mockSidebar = <div data-testid="sidebar">Sidebar Content</div>;
    const mockContent = <div data-testid="content">Content Area</div>;

    render(
      <AppLayout
        sidebar={mockSidebar}
        content={mockContent}
      />
    );

    // Kiểm tra xem sidebar có được render không
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    
    // Kiểm tra xem content area có được render không
    expect(screen.getByTestId('content')).toBeInTheDocument();
    
    // Kiểm tra xem tiêu đề ứng dụng có hiển thị không
    expect(screen.getByText('Kilo Note')).toBeInTheDocument();
  });
});
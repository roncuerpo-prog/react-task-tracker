
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe('TaskFlow Application', () => {
  it('adds a new task successfully', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('New task'), {
      target: { value: 'Finish homework' }
    });

    fireEvent.click(screen.getByText('+ Add Task'));

    expect(screen.getByText('Finish homework')).toBeInTheDocument();
    expect(screen.getByText('0 of 1 tasks completed')).toBeInTheDocument();
  });

  it('prevents adding an empty task', () => {
    render(<App />);

    fireEvent.click(screen.getByText('+ Add Task'));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Task name is required.'
    );

    expect(screen.getByText('0 of 0 tasks completed')).toBeInTheDocument();
  });

  it('prevents duplicate tasks', () => {
    render(<App />);

    const input = screen.getByLabelText('New task');

    fireEvent.change(input, {
      target: { value: 'Study Mathematics' }
    });

    fireEvent.click(screen.getByText('+ Add Task'));

    fireEvent.change(input, {
      target: { value: 'study mathematics' }
    });

    fireEvent.click(screen.getByText('+ Add Task'));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'This task already exists.'
    );
  });

  it('marks a task as completed', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('New task'), {
      target: { value: 'Read a book' }
    });

    fireEvent.click(screen.getByText('+ Add Task'));

    fireEvent.click(screen.getByRole('checkbox', {
      name: 'Read a book'
    }));

    expect(screen.getByText('1 of 1 tasks completed')).toBeInTheDocument();
  });

  it('deletes a task successfully', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('New task'), {
      target: { value: 'Clean my room' }
    });

    fireEvent.click(screen.getByText('+ Add Task'));

    fireEvent.click(screen.getByRole('button', {
      name: 'Delete Clean my room'
    }));

    expect(screen.queryByText('Clean my room')).not.toBeInTheDocument();
    expect(screen.getByText('0 of 0 tasks completed')).toBeInTheDocument();
  });
});

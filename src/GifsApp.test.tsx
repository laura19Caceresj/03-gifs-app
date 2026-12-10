import { describe, expect, test } from 'vitest';
import { render } from '@testing-library/react';
import { GifsApp } from './GifsApp';



// toMatchSnapshot the GifsApp 
describe('GifsApp', () => {
    test('should render components properly', () => {
        const { container } = render(<GifsApp />);

        expect(container).toMatchSnapshot();
    });
});
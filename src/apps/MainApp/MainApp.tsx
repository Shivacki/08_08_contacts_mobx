import './MainApp.scss';
import {ThemeProvider} from 'react-bootstrap';
import { App } from 'src/apps/App'


export const MainApp = () => {

  return (
    <ThemeProvider
      breakpoints={['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs']}
      minBreakpoint="xxs"
    >
      <App/>
    </ThemeProvider>
  );
};

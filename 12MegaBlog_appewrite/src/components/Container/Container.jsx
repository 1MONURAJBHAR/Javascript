import React from 'react'

function Container({children}) {
    return <div className='w-full max-w-7xl mx-auto px-4'>{children}</div>;
}

export default Container

/**What’s happening here:
You’re defining a React functional component named Container.
It takes a prop called children — this represents whatever JSX you wrap inside <Container>...</Container>.
Inside the return statement, you render a <div> that:
Has Tailwind CSS classes applied.
Displays the children inside it.


Tailwind Classes Explanation
| Class       | Meaning                                                       |
| ----------- | ------------------------------------------------------------- |
| `w-full`    | The container takes full width of the screen.                 |
| `max-w-7xl` | But it won’t grow beyond a **maximum width** (around 1280px). |
| `mx-auto`   | Centers the container horizontally on the page.               |
| `px-4`      | Adds horizontal padding (useful for smaller screens).         |

So it’s a responsive, centered layout wrapper — perfect for keeping your page content aligned and readable on any screen size.
///////////////////////////////////////////////////////////////////
Example Usage
You can use it like this:
import Container from './components/Container';

function Home() {
  return (
    <Container>
      <h1 className="text-2xl font-bold">Welcome to My App</h1>
      <p>This content will stay centered and responsive.</p>
    </Container>
  );
}


This renders:

<div class="w-full max-w-7xl mx-auto px-4">
  <h1>Welcome to My App</h1>
  <p>...</p>
</div>


Summary
| Part        | Purpose                                    |
| ----------- | ------------------------------------------ |
| `children`  | Anything nested inside `<Container>`       |
| `max-w-7xl` | Keeps content readable on large screens    |
| `mx-auto`   | Centers horizontally                       |
| `px-4`      | Adds mobile padding                        |
| **Result**  | A responsive, centered container component |

*/
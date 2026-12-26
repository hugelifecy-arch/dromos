/**
 * For the ref of a message below a form. The Enter key sends the form from any field, and on a phone the message
 * would then stand below the screen or behind the menu.
 */
export const intoView = (message: HTMLElement | null) => message?.scrollIntoView({ block: 'center' });

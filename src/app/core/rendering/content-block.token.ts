import {InjectionToken, Type} from '@angular/core';
/**
 * This is our new, dynamic registry key.
 * It's an InjectionToken that will be used to provide an array of all
 * available content block components (`Type<any>`).
 * The `multi: true` provider (which we'll set up next) is what makes this so powerful.
 */
export const CONTENT_BLOCK_COMPONENTS = new InjectionToken<Type<any>[]>('CONTENT_BLOCK_COMPONENTS');

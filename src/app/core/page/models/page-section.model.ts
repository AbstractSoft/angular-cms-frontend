/**
 * Represents a single, reusable block or "part" of a content page.
 * This is the model that defines our dynamic rendering strategy at the block level.
 */
export interface PageSection {
  /**
   * The "Strategy Selector". This string must match a key in the PageComponent's
   * componentMap to determine which Angular component to render for this part.
   * e.g., 'PageHeaderComponent', 'CoursesComponent', 'MarkdownRendererComponent'.
   */
  component: string;

  /**
   * The flexible data "payload" for this specific part. The shape of this object
   * is determined by the component that will be rendering it.
   */
  data: Record<string, any>;
}

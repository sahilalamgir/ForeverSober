export interface ResourceModule {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  content: string;
  categoryId: string;
}

export interface ResourceCategory {
  id: string;
  title: string;
  icon: string;
  modules: ResourceModule[];
}

export interface ResourcesData {
  categories: ResourceCategory[];
} 
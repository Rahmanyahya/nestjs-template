export interface CourseRepository {
  create(data: any): Promise<any>;
  findAll(): Promise<any[]>;
  delete(id: string): Promise<void>;
}

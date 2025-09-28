import { CreateCourseRequest } from "../dto/create-course.dto";
import { CourseRepository } from "../../domain/course.repository";

export class CreateCourseUseCase {
  constructor(private readonly repo: CourseRepository) {}

  async execute(request: CreateCourseRequest) {
    return this.repo.create(request);
  }
}

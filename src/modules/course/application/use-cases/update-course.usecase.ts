import { UpdateCourseRequest } from "../dto/update-course.dto";
import { CourseRepository } from "../../domain/course.repository";

export class UpdateCourseUseCase {
  constructor(private readonly repo: CourseRepository) {}

  async execute(request: UpdateCourseRequest) {
    return this.repo.create(request);
  }
}

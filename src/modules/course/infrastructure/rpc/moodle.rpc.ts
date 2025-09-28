import { Injectable } from "@nestjs/common";

@Injectable()
export class MoodleRpc {
  async fetchCoursesFromMoodle() {
    // simulasi RPC call
    return [{ id: "ext-1", title: "Moodle Course 1" }];
  }
}

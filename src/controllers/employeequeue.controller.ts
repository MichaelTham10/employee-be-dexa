import { Controller } from "@nestjs/common";
import { EventPattern, Payload } from "@nestjs/microservices";
import { UpdateEmpQueueModel } from "src/models/employee/UpdateEmpQueueModel";
import { EmployeeService } from "src/services/employee.service";


@Controller()
export class EmployeeQueueController {
    constructor(private readonly empService: EmployeeService) { }

    @EventPattern('emp_upd_check_in')
    async handleCheckIn(@Payload() data: UpdateEmpQueueModel) {
        console.log(`${data.empNo}: ${JSON.stringify(data)}`);
        await this.empService.updateLastCheckIn(data);
    }

    @EventPattern('emp_upd_check_out')
    async handleCheckOut(@Payload() data: UpdateEmpQueueModel) {
        console.log(`${data.empNo}: ${JSON.stringify(data)}`);
        await this.empService.updateLastCheckOut(data);
    }
}

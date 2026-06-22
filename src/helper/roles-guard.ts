import { CanActivate, ExecutionContext, Injectable, SetMetadata } from "@nestjs/common"
import { Reflector } from "@nestjs/core"

@Injectable()
export class RoleGuard implements CanActivate{
    constructor (private Reflector: Reflector){}
    canActivate(context: ExecutionContext): boolean{
        const roles = this.Reflector.get<string[]>(`roles`,context.getHandler())
        if(!roles) return true

        const request = context.switchToHttp().getRequest()
        const user = request.user
        return roles.includes(user?.roles)
    }
}


export const Roles = (...roles: string[]) => {
    return SetMetadata (roles,roles)
}
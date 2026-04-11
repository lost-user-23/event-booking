import {RSVP} from "@/models/mongoose/RSVP"

export async function promoteFromWaitlist(eventId: string){
    const next = await RSVP.findOne({event: eventId, status: "waitlist"}).sort({position:1})
    if(!next) return

    next.status = "confirmed"
    next.position = null
    await next.save()

    // Shift positions
    await RSVP.updateMany(
        {event: eventId, status: "waitlist"},
        {$inc: {position: -1}}
    )
}
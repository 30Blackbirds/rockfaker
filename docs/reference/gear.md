# Gear

Rehearsal-room and sound-engineer data. Makers and model names are invented.

## Instruments and pedals

Tunings follow the genre; a pedalboard is in signal order.

```ts
faker.gear.tuning("Doom Metal");
faker.gear.guitar();
faker.gear.bass();
faker.gear.amp({ for: "bass" });
faker.gear.drumKit();
faker.gear.synth();
faker.gear.pedalboard(5);
```

<Try method="gear.pedalboard" :args='[5]' />

## Riders, rooms and faults

A fictional rider, what a rehearsal room contains, and what is broken today.

```ts
faker.gear.rider("Velvet Wolves");
faker.gear.rehearsalRoomKit({ size: "medium" });
faker.gear.faultReport();
```

<Try method="gear.rider" />

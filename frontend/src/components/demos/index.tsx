import type { ComponentType } from 'react'
import { BinaryDemo } from './BinaryDemo'
import { CssDemo } from './CssDemo'
import { DockerDemo } from './DockerDemo'
import { EventsDemo } from './EventsDemo'
import { ExpressDemo } from './ExpressDemo'
import { FlutterDemo } from './FlutterDemo'
import { GitDemo } from './GitDemo'
import { HtmlDemo } from './HtmlDemo'
import { LoopDemo } from './LoopDemo'
import { NestDemo } from './NestDemo'
import { NextDemo } from './NextDemo'
import { ParabolaDemo } from './ParabolaDemo'
import { PostgresDemo } from './PostgresDemo'
import { RangeDemo } from './RangeDemo'
import { SatDemo } from './SatDemo'
import { ServerDemo } from './ServerDemo'
import { StateDemo } from './StateDemo'
import { TailwindDemo } from './TailwindDemo'
import { TypesDemo } from './TypesDemo'
import { VueDemo } from './VueDemo'

/** Fan rasmining nomi (backend/src/content/content.schema.ts dagi ARTS) => o‘sha fanning jonli misoli. */
export const demos: Partial<Record<string, ComponentType>> = {
  maths: ParabolaDemo,
  informatics: BinaryDemo,
  sat: SatDemo,
  programming: LoopDemo,
  html: HtmlDemo,
  css: CssDemo,
  javascript: EventsDemo,
  typescript: TypesDemo,
  react: StateDemo,
  vue: VueDemo,
  nextjs: NextDemo,
  tailwind: TailwindDemo,
  node: ServerDemo,
  nestjs: NestDemo,
  express: ExpressDemo,
  postgresql: PostgresDemo,
  docker: DockerDemo,
  git: GitDemo,
  python: RangeDemo,
  flutter: FlutterDemo,
}

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const foodImages = [
  {
    names: ['zanahoria', 'carrot'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-26-09-414_com.google.android.googlequicksearchbox-edit-4SYXgMXDtL1XtGxbbjHysMdKCjiFNS.jpg',
  },
  {
    names: ['huevo', 'egg'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-25-43-089_com.google.android.googlequicksearchbox-edit-4J5TiKy0xRyjlT5YOLlanRA1LvhlhB.jpg',
  },
  {
    names: ['almendra', 'almond'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-26-35-203_com.google.android.googlequicksearchbox-edit-OuiV6SpRPROyyljxWRzhnYNMQlhs11.jpg',
  },
  {
    names: ['espinaca', 'spinach'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-23-59-728_com.google.android.googlequicksearchbox-edit-cxAYnHrBZvrjZNwJHTgCb3kbvRAZPg.jpg',
  },
  {
    names: ['manzana', 'apple'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-19-42-52-069_com.google.android.googlequicksearchbox-edit-63PiiYwXIaVVWA7FxtvFrEdWzpICAy.jpg',
  },
  {
    names: ['plátano', 'platano', 'banana'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-25-05-775_com.google.android.googlequicksearchbox-edit-YfS03YVjaC0JNnyoujCPOwAxBH7CFg.jpg',
  },
  {
    names: ['arándano', 'arandano', 'blueberry'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-27-08-264_com.google.android.googlequicksearchbox-edit-NHr1LEb5we6Zqyx8ZPaQ3so2lZGX7i.jpg',
  },
  {
    names: ['salmón', 'salmon'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/as-grilled-salmon-bvfk-jumbo-koMxRQ4FPDo8SzMN4SeFKuQyV4UJQi.jpg',
  },
  {
    names: ['brócoli', 'broccoli', 'brocoli'],
    imageUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-05-11-20-02-17-150_com.google.android.googlequicksearchbox-edit-XOiNZ8Hte2CYggrzX5jlWLyyoTUVpW.jpg',
  },
]

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    let updatedCount = 0
    const updates: string[] = []

    for (const foodImage of foodImages) {
      for (const name of foodImage.names) {
        const { data: foods, error: fetchError } = await supabase
          .from('foods')
          .select('id, name')
          .ilike('name', `%${name}%`)

        if (fetchError) {
          console.error(`Error fetching foods with name like ${name}:`, fetchError)
          continue
        }

        for (const food of foods || []) {
          const { error: updateError } = await supabase
            .from('foods')
            .update({ image_url: foodImage.imageUrl })
            .eq('id', food.id)

          if (updateError) {
            console.error(`Error updating ${food.name}:`, updateError)
          } else {
            updates.push(`✓ Updated ${food.name}`)
            updatedCount++
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: `Updated ${updatedCount} foods with images`,
      updates,
    })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Use POST to update food images',
    endpoint: '/api/admin/update-food-images',
  })
}

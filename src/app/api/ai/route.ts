import { NextRequest, NextResponse } from "next/server";

// Simple in-memory store for demo (replace with DB later)
const planTemplates = {
  morning: [
    { time: "09:00", title: "去派绅健身", category: "fitness" },
    { time: "10:30", title: "休息与拉伸", category: "health" },
  ],
  afternoon: [
    { time: "13:30", title: "教资科二 - Coco 第一章", category: "study" },
    { time: "15:00", title: "粉笔刷题 - 30题", category: "study" },
    { time: "16:30", title: "Python - 函数", category: "study" },
  ],
  evening: [
    { time: "19:00", title: "Office - 未来教育真题2", category: "study" },
    { time: "21:00", title: "今日总结与复盘", category: "health" },
  ],
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, reason, context } = body;

    if (action === "adjust" && reason) {
      // For MVP: simple rule-based adjustment
      let adjustedPlan = { ...planTemplates };

      // Handle common scenarios
      if (reason.includes("出去玩") || reason.includes("外出")) {
        adjustedPlan = {
          morning: planTemplates.morning.slice(0, 1),
          afternoon: planTemplates.afternoon,
          evening: planTemplates.evening,
        };
        return NextResponse.json({
          success: true,
          message: "已为你调整计划，上午健身保留，其他任务移到下午和晚上",
          plan: adjustedPlan,
        });
      }

      if (reason.includes("姨妈") || reason.includes("不舒服")) {
        adjustedPlan = {
          morning: [],
          afternoon: planTemplates.afternoon,
          evening: planTemplates.evening.slice(0, 1),
        };
        return NextResponse.json({
          success: true,
          message: "已为你降低强度，取消了健身，保留了主要学习任务",
          plan: adjustedPlan,
        });
      }

      if (reason.includes("困") || reason.includes("累")) {
        adjustedPlan = {
          morning: [],
          afternoon: planTemplates.afternoon.slice(0, 2),
          evening: planTemplates.evening.slice(0, 1),
        };
        return NextResponse.json({
          success: true,
          message: "已减少任务量，只保留了核心学习任务，加油！",
          plan: adjustedPlan,
        });
      }

      if (reason.includes("家教") || reason.includes("上课")) {
        adjustedPlan = {
          morning: planTemplates.morning,
          afternoon: planTemplates.afternoon.slice(0, 1),
          evening: planTemplates.evening,
        };
        return NextResponse.json({
          success: true,
          message: "已调整计划，下午2点前的任务移到其他时间段",
          plan: adjustedPlan,
        });
      }

      // Default: generate standard plan
      return NextResponse.json({
        success: true,
        message: "已为你生成今日计划",
        plan: planTemplates,
      });
    }

    // Generate standard daily plan
    return NextResponse.json({
      success: true,
      message: "今日计划已生成",
      plan: planTemplates,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "计划生成失败，请稍后重试" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    plan: planTemplates,
  });
}

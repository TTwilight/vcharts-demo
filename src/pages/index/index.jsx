import { Button, View } from "@tarojs/components";
import { useLoad } from "@tarojs/taro";
import "./index.scss";
import { useState, useEffect } from "react";
import VChart from "@visactor/taro-vchart";
import { useRef } from "react";

const initialSpec = {
  type: "line",
  data: {
    values: [
      { type: "Nail polish", country: "Africa", value: 4229 },
      { type: "Nail polish", country: "EU", value: 4376 },
      { type: "Nail polish", country: "China", value: 3054 },
      { type: "Nail polish", country: "USA", value: 12814 },
      { type: "Eyebrow pencil", country: "Africa", value: 3932 },
      { type: "Eyebrow pencil", country: "EU", value: 3987 },
      { type: "Eyebrow pencil", country: "China", value: 5067 },
      { type: "Eyebrow pencil", country: "USA", value: 13012 },
      // { type: "Rouge", country: "Africa", value: 5221 },
      // { type: "Rouge", country: "EU", value: 3574 },
      // { type: "Rouge", country: "China", value: 7004 },
      // { type: "Rouge", country: "USA", value: 11624 },
      // { type: "Lipstick", country: "Africa", value: 9256 },
      // { type: "Lipstick", country: "EU", value: 4376 },
      // { type: "Lipstick", country: "China", value: 9054 },
      // { type: "Lipstick", country: "USA", value: 8814 },
      // { type: "Eyeshadows", country: "Africa", value: 3308 },
      // { type: "Eyeshadows", country: "EU", value: 4572 },
      // { type: "Eyeshadows", country: "China", value: 12043 },
      // { type: "Eyeshadows", country: "USA", value: 12998 },
      // { type: "Eyeliner", country: "Africa", value: 5432 },
      // { type: "Eyeliner", country: "EU", value: 3417 },
      // { type: "Eyeliner", country: "China", value: 15067 },
      // { type: "Eyeliner", country: "USA", value: 12321 },
      // { type: "Foundation", country: "Africa", value: 13701 },
      // { type: "Foundation", country: "EU", value: 5231 },
      // { type: "Foundation", country: "China", value: 10119 },
      // { type: "Foundation", country: "USA", value: 10342 },
      // { type: "Lip gloss", country: "Africa", value: 4008 },
      // { type: "Lip gloss", country: "EU", value: 4572 },
      // { type: "Lip gloss", country: "China", value: 12043 },
      // { type: "Lip gloss", country: "USA", value: 22998 },
      // { type: "Mascara", country: "Africa", value: 18712 },
      // { type: "Mascara", country: "EU", value: 6134 },
      // { type: "Mascara", country: "China", value: 10419 },
      // { type: "Mascara", country: "USA", value: 11261 },
    ],
  },
  title: {
    visible: true,
    text: "图表层级过高",
  },
  percent: true,
  xField: "type",
  yField: "value",
  seriesField: "country",
  legends: [{ visible: true, position: "middle", orient: "bottom" }],
  axes: [
    {
      orient: "left",
      label: {
        formatMethod(val) {
          return `${(val * 100).toFixed(2)}%`;
        },
      },
    },
  ],
};

export default function Index() {
  useLoad(() => {
    console.log("Page loaded");
  });

  const [spec, setSpec] = useState(initialSpec);
  const chartIns = useRef(null);

  // 每隔 3 秒随机变化数据一点
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("每 3 秒随机更新图表数据");
      setSpec((prev) => {
        const newValues = prev.data.values.map((v) => {
          // 随机倍数，范围大约在 0.85 到 1.25（±15~25%）
          const factor = 0.85 + Math.random() * 0.4;
          // 额外的整数抖动，范围大约在 -25 到 +25
          const jitter = Math.floor((Math.random() - 0.5) * 50);
          const newVal = Math.max(0, Math.round(v.value * factor + jitter));
          return { ...v, value: newVal };
        });
        console.log('newValues', newValues[0]);
        return {
          ...prev,
          title: { ...prev.title, text: `图表已随机更新（${new Date().toLocaleTimeString()}）` },
          data: { ...prev.data, values: newValues },
        };
      });
         


    
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View>
      <View style={{ position: "fixed", left: 0, top: 0, width: "100vw", zIndex: 9999 }}>
        <Button>滚动图表至此处，会被图表遮挡</Button>
      </View>
   
      <View style={{ width: "80vw", margin: "0 auto" }}>
        <VChart
          type="weapp"
          spec={spec}
          options={{
            // renderCanvas:'canvasId'
            // options3d: {
            //   enable: false,
            //   enableView3dTransform: false,
            // },
            // mode: "miniApp",
          }}
          canvasId="canvasId"
          style={{
            height: "45vh",
            width: "70%",
            // zIndex: 1,
          }}
          onChartInit={(chart) => {
            console.log("图表初始化完成:", chart);
            chartIns.current = chart;
          }}
          onChartReady={(chart) => {
            console.log("图表渲染完成:", chart);
          }}
          onChartUpdate={(chart) => {
            console.log("图表更新完成:", chart);
          }}
        />
      </View>
     
    </View>
  );
}
